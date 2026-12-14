/**
 * Profile-named Antigravity subagent provider. DSH owns a real child Agent and
 * Session; that child's LLM route talks to one long-lived Google Antigravity
 * CLI (`agy`) process over the product's native stream-json protocol, and each
 * native tool step becomes a durable progress row in the child Session.
 *
 * The CLI keeps native authentication, settings and execution; this provider
 * adds child-session continuity, live progress, result mapping and teardown.
 * No ACP server is involved: the CLI runs in its own `--print` stream-json mode.
 *
 * @module @xgone/dsh-subagent-antigravity
 */

import z from '@deepseek-ai/schemastery'
import { MAX_TIMER_DELAY_MS } from '@deepseek-ai/dsh-timeout'
import { assertPositiveFinite } from '@deepseek-ai/dsh-subagent'
import {
  ANTIGRAVITY_PERMISSION_MODES,
  DEFAULT_ANTIGRAVITY_PERMISSION_MODE,
  DEFAULT_DISPOSE_EOF_GRACE_MS,
  DEFAULT_DISPOSE_GRACE_MS,
  volatileValue,
} from './antigravity.js'
import { installAutoDelegateRouting } from './enforcement.js'
import { createAgyQuotaReader } from './agy-quota.js'
import { AntigravityStreamLlmAdapter } from './adapter.js'
import { STREAM_MODEL, STREAM_PROVIDER } from './stream-json.js'
import { STREAM_SESSION_DOMAIN_SPEC } from './session-domain.js'
import { QUOTA_DOMAIN_SPEC } from './quota-domain.js'
import { createAgyProgressTool } from './progress-tool.js'

export const name = 'subagent-antigravity'
export const inject = [
  'subagents',
  'subprocess',
  'systemPrompt',
  'agents',
  'tools',
  'llm',
  'storageDomain',
]

const DEFAULT_PROVIDER_NAME = 'antigravity'
const DEFAULT_COMMAND = 'agy'
const AUTO_DELEGATE_SECTION_NAME = 'subagent-antigravity:auto-delegation'
const AGY_QUOTA_ROUTE_PATH = '/api/xgone/agy-quota'

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {object} config - resolved provider config.
 * @param {object} [storage] - durable snapshot cache.
 * @param {object} [storage.seed] - last persisted snapshot from a previous Host run.
 * @param {(snapshot: object) => void} [storage.persist] - write a fresh reading back.
 */
function installAgyQuotaRoute(ctx, config, storage) {
  const quotaReader = createAgyQuotaReader({
    subprocess: ctx.subprocess,
    // Live accessors: a command-path or env edit applies to the next probe.
    command: () => volatileValue(config.command),
    env: () => volatileValue(config.env) ?? {},
    cwd: process.cwd(),
    seed: storage?.seed,
    persist: storage?.persist,
  })
  ctx.effect(() => async () => { await quotaReader.dispose() }, 'subagent-antigravity.agy-quota-reader')
  ctx.inject(['connection'], (connectionCtx) => {
    connectionCtx.effect(() => connectionCtx.connection.fetch.register({
      path: AGY_QUOTA_ROUTE_PATH,
      methods: ['GET'],
      requestBody: 'buffered',
      fetch: async (request) => {
        if (request.signal.aborted) return new Response(null, { status: 204 })
        try {
          const snapshot = await quotaReader.read(request.signal)
          if (request.signal.aborted) return new Response(null, { status: 204 })
          return Response.json(snapshot, { headers: { 'cache-control': 'no-store' } })
        } catch {
          if (request.signal.aborted) return new Response(null, { status: 204 })
          return Response.json({
            status: 'unavailable', reason: 'internal', groups: [], fetchedAt: new Date().toISOString(),
          }, { headers: { 'cache-control': 'no-store' } })
        }
      },
    }), 'subagent-antigravity.agy-quota-route')
  })
}

/**
 * Prompt guidance used only when `autoDelegate` is enabled. DSH retains the
 * parent Session and one light scheduling/relay turn; Antigravity performs the
 * delegated work in its independent CLI session.
 */
export const AUTO_DELEGATE_INSTRUCTIONS = [
  'Automatic Antigravity delegation is enabled.',
  'For each new user task, call `subagent_antigravity` exactly once before doing any work yourself. Give a concise `description` and a self-contained `prompt` with the request and needed context; the child does not inherit this conversation. Omit `cwd` for the current workspace; set it only when the user chose another directory.',
  'A start acknowledgement is not the result. End your turn and wait for the completion notice; do not poll or start another child.',
  'When the child completion notice arrives, do not delegate it again. Relay the final answer or failure diagnostic faithfully. If the child failed, report the failure and stop; do not take over the task or retry it yourself unless the user explicitly asks for a fallback.',
  'If required image or attachment content is not available in the workspace, tell the user and ask for accessible text or a path.',
].join('\n')

/**
 * Deployment-owned model, permission, environment and process-release settings.
 * @typedef {object} Config
 * @property {string} [providerName] - registry name on `ctx.subagents` (default `antigravity`).
 * @property {string} [command] - `agy` executable name or absolute path resolved by the subprocess seam (default `agy`).
 * @property {string} [model] - native model slug passed as `--model`; omitted to inherit Antigravity settings.
 * @property {string} [effort] - native reasoning effort passed as `--effort`; omitted to inherit.
 * @property {string} [agent] - native custom agent passed as `--agent`; omitted to inherit.
 * @property {import('@deepseek-ai/cordis').Volatile<'default'|'accept-edits'|'auto'|'dangerously-skip-permissions'>} permissionMode - volatile permission posture exposed in the Plugins form.
 * @property {Record<string, string>} [env] - explicit child environment layered over the scrubbed parent environment.
 * @property {number} [disposeEofGraceMs] - grace for the CLI to flush a session after stdin EOF.
 * @property {number} [disposeGraceMs] - grace between managed-range termination tiers.
 * @property {import('@deepseek-ai/cordis').Volatile<boolean>} autoDelegate - hide built-in DSH subagent tools for each live Agent and ask it to use `subagent_antigravity` for new user tasks.
 */

export const Config = z.object({
  providerName: z.string().min(1).default(DEFAULT_PROVIDER_NAME),
  // Every field the Plugins form edits must be volatile: a volatile form is the
  // only one the plugin configuration page can write, and a live accessor means
  // a change applies to the next child spawn without restarting the plugin.
  command: z.string().min(1).default(DEFAULT_COMMAND).volatile(),
  model: z.string().min(1).volatile(),
  effort: z.string().min(1).volatile(),
  agent: z.string().min(1).volatile(),
  permissionMode: z.union([...ANTIGRAVITY_PERMISSION_MODES])
    .default(DEFAULT_ANTIGRAVITY_PERMISSION_MODE)
    .volatile(),
  env: z.dict(z.string()).default({}).volatile(),
  disposeEofGraceMs: z.number().min(1).max(MAX_TIMER_DELAY_MS).default(DEFAULT_DISPOSE_EOF_GRACE_MS).volatile(),
  disposeGraceMs: z.number().min(1).max(MAX_TIMER_DELAY_MS).default(DEFAULT_DISPOSE_GRACE_MS).volatile(),
  autoDelegate: z.boolean().default(false).volatile(),
})

class AntigravityProvider {
  /** @param {string} providerName @param {import('@deepseek-ai/cordis').Context} ctx @param {Required<Omit<Config, 'model'|'effort'|'agent'>> & Pick<Config,'model'|'effort'|'agent'>} config */
  constructor(providerName, ctx, config) {
    this.name = providerName
    this.capabilities = Object.freeze({
      agentOptions: true,
      agentPreset: true,
      outputSchema: true,
      depthLimit: true,
    })
    this.inheritsParentContext = false
    // A local provider: the subagent manager reserves the child Session,
    // creates the child Agent, delivers prompts, resumes it cold and disposes
    // it. The provider only supplies route defaults and its capabilities.
    this.continuable = true
    this.agentRouteDefaults = Object.freeze({ provider: STREAM_PROVIDER, model: STREAM_MODEL })
    this.ctx = ctx
    this.config = config
  }
}

/**
 * Register one Profile-named Antigravity provider.
 * @param {import('@deepseek-ai/cordis').Context} ctx - context carrying shared subagent, subprocess, LLM and storage services.
 * @param {Config} config - registry name, executable, model/effort/agent overrides, permission mode, env and disposal grace.
 */
export async function apply(ctx, config) {
  /** @type {Required<Omit<Config, 'model'|'effort'|'agent'>> & Pick<Config,'model'|'effort'|'agent'>} */
  const resolved = {
    providerName: config.providerName ?? DEFAULT_PROVIDER_NAME,
    command: config.command,
    model: config.model,
    effort: config.effort,
    agent: config.agent,
    permissionMode: config.permissionMode,
    env: config.env,
    disposeEofGraceMs: config.disposeEofGraceMs,
    disposeGraceMs: config.disposeGraceMs,
    autoDelegate: config.autoDelegate,
  }
  const eofGrace = volatileValue(resolved.disposeEofGraceMs)
  const disposeGrace = volatileValue(resolved.disposeGraceMs)
  assertPositiveFinite('subagent-antigravity', 'disposeEofGraceMs', eofGrace)
  assertPositiveFinite('subagent-antigravity', 'disposeGraceMs', disposeGrace)
  if (eofGrace > MAX_TIMER_DELAY_MS) {
    throw new Error(`subagent-antigravity: disposeEofGraceMs must be no greater than ${MAX_TIMER_DELAY_MS}`)
  }
  if (disposeGrace > MAX_TIMER_DELAY_MS) {
    throw new Error(`subagent-antigravity: disposeGraceMs must be no greater than ${MAX_TIMER_DELAY_MS}`)
  }
  const quotaDomain = await ctx.storageDomain.open(QUOTA_DOMAIN_SPEC)
  ctx.effect(() => () => quotaDomain.close(), 'subagent-antigravity.agy-quota-domain')
  const quotaTable = quotaDomain.table('snapshot')
  const quotaRecord = quotaTable.get('last')
  let quotaSeed
  if (typeof quotaRecord?.json === 'string') {
    try {
      const parsed = JSON.parse(quotaRecord.json)
      if (parsed?.status === 'ready' && Array.isArray(parsed.groups)) quotaSeed = parsed
    } catch {
      // A corrupt cache is ignored; the reader simply probes the CLI.
    }
  }
  installAgyQuotaRoute(ctx, resolved, {
    seed: quotaSeed,
    persist: (snapshot) => {
      void Promise.resolve(quotaTable.put('last', { json: JSON.stringify(snapshot) })).catch(() => {})
    },
  })

  const streamSessionDomain = await ctx.storageDomain.open(STREAM_SESSION_DOMAIN_SPEC)
  ctx.effect(() => () => streamSessionDomain.close(), 'subagent-antigravity.stream-session-domain')
  const adapter = new AntigravityStreamLlmAdapter(ctx, resolved, streamSessionDomain)
  ctx.llm.registerAdapter([STREAM_PROVIDER], adapter)
  // The proxy row is Agent-scoped: only a child routed through this adapter can
  // call it, so each such Agent gets its own registration when it is created.
  // Registering it on the plugin context would offer an internal tool to every
  // Agent in the profile.
  const progressTool = createAgyProgressTool(adapter)
  /** @type {Map<object, () => void>} */
  const progressTools = new Map()
  const syncProgressTool = (agent) => {
    const registered = progressTools.get(agent)
    const wanted = agent?.options?.provider === STREAM_PROVIDER
    if (registered !== undefined) {
      if (wanted) return
      progressTools.delete(agent)
      registered()
      return
    }
    if (!wanted) return
    progressTools.set(agent, agent.ctx.tools.register(progressTool))
  }
  const syncEveryProgressTool = () => {
    for (const agent of ctx.agents.list()) syncProgressTool(agent)
  }
  ctx.on('agent/created', ({ agent }) => syncProgressTool(agent))
  ctx.on('agent/disposed', ({ agent }) => {
    const dispose = progressTools.get(agent)
    if (dispose === undefined) return
    progressTools.delete(agent)
    // The Agent scope usually released it already; disposing again is a no-op.
    try { dispose() } catch { /* already released */ }
  })
  syncEveryProgressTool()
  ctx.effect(() => () => {
    for (const dispose of progressTools.values()) {
      try { dispose() } catch { /* the Agent scope already released it */ }
    }
    progressTools.clear()
  }, 'subagent-antigravity.progress-tools')
  ctx.effect(() => () => adapter.disposeAll(), 'subagent-antigravity.stream-sessions')

  ctx.subagents.registerProvider(new AntigravityProvider(resolved.providerName, ctx, resolved))
  const routing = installAutoDelegateRouting(ctx)
  let disposeAutoDelegateSection
  const syncAutoDelegateSection = () => {
    const enabled = resolved.autoDelegate.get()
    routing.setEnabled(enabled)
    if (enabled) {
      if (disposeAutoDelegateSection === undefined) {
        disposeAutoDelegateSection = ctx.systemPrompt.section({
          name: AUTO_DELEGATE_SECTION_NAME,
          order: ctx.systemPrompt.getSectionOrder('TOOL_SUBAGENT') + 10,
          text: AUTO_DELEGATE_INSTRUCTIONS,
          interpolate: false,
        })
      }
    } else if (disposeAutoDelegateSection !== undefined) {
      disposeAutoDelegateSection()
      disposeAutoDelegateSection = undefined
    }
  }
  ctx.effect(() => {
    const offSettings = ctx.on('settings/document-updated', syncAutoDelegateSection)
    syncAutoDelegateSection()
    return () => {
      offSettings()
      routing.dispose()
      disposeAutoDelegateSection?.()
      disposeAutoDelegateSection = undefined
    }
  }, 'subagent-antigravity.auto-delegation')
}
