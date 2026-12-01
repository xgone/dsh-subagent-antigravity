window.__ModuleLoader__.load({
  id: '@xgone/dsh-subagent-antigravity',
  factory(require) {
    const React = require('react')
    const { createPortal } = require('react-dom')
    const h = React.createElement
    const NAMESPACE = '@xgone/dsh-subagent-antigravity-ui'
    const PACKAGE = '@xgone/dsh-subagent-antigravity'
    const LEGACY_PACKAGE = 'dsh-subagent-antigravity'
    const ROW_ID = 'subagent-antigravity'

    const dictionaries = {
      en: {
        toggle: 'Automatically delegate new tasks to Antigravity',
        help: 'When enabled, DSH hides its built-in subagent tools and asks the model to delegate each new task to Antigravity. DSH still schedules the child and relays its final result; the model may still answer directly or use other tools.',
        summaryOn: 'Automatic Antigravity delegation is on.',
        summaryOff: 'Automatic Antigravity delegation is off.',
        loading: 'Loading configuration…',
        unavailable: 'This configuration is not available in the current profile.',
        readOnly: 'This profile does not allow configuration changes.',
        saving: 'Saving…',
        saved: 'Saved.',
        saveFailed: 'Could not save this setting. Refresh the page and try again.',
        quotaLabel: 'Agy quota',
        quotaLoading: 'Loading Agy quota…',
        quotaUnavailable: 'Agy quota unavailable',
        quotaUnavailableHelp: 'Check that the Agy CLI is installed and signed in.',
        quotaSignIn: 'Sign in to agy in a terminal',
        quotaSignInHelp: 'Run agy login in a terminal, then refresh.',
        toolStatePreparing: 'preparing',
        toolStateRunning: 'running',
        toolStateDone: 'done',
        toolStateFailed: 'failed',
        toolExpand: 'show output',
        toolCollapse: 'hide output',
        toolArguments: 'arguments',
        toolExitCode: 'exit {code}',
        quotaTitle: 'Agy account quota',
        quotaLocale: 'en',
        quotaNextReset: 'Earliest reset: {window} · {absolute} ({relative})',
        quotaRemaining: '{window} {percent}% left',
        quotaShort: '{window} {percent}%',
        quotaMobile: 'Agy·{percent}%',
        quotaReset: 'Next reset {relative} ({absolute})',
        quotaResetExpired: 'Resetting soon (expired)',
        quotaResetSoon: 'Resetting soon',
        quotaResetExpiredTag: 'expired',
        quotaToday: 'Today',
        quotaTomorrow: 'Tomorrow',
        quotaLastUpdated: 'Updated {time} ({relative})',
        quotaUpdatedRelative: 'Updated {relative}',
        quotaStale: 'stale',
        quotaBadgeTight: 'Tight',
        quotaBadgeLow: 'Low',
        quotaWindowFiveHours: '5h',
        quotaWindowWeek: 'week',
        quotaWindowMonth: 'month',
        quotaWindowOther: 'limit',
        quotaWindowChipFiveHours: '5h window',
        quotaWindowChipWeek: 'Weekly window',
        quotaWindowChipMonth: 'Monthly window',
        quotaWindowChipOther: '{window} window',
        quotaProviderSwitch: 'Quota source',
        quotaProviderGemini: 'Gemini',
        quotaProviderClaude: 'Claude',
        quotaProviderOther: 'Other',
        permissionMode: 'Antigravity permission mode',
        permissionModeHelp: 'Headless runs cannot answer approval prompts. Auto mode may be unavailable for some accounts; in that case the CLI falls back to Default.',
        permissionDefault: 'Default — sandboxed; approval prompts can block commands',
        permissionAcceptEdits: 'Accept edits — workspace edits are allowed; commands may require approval',
        permissionAuto: 'Auto — sandboxed commands are automatically reviewed where supported',
        permissionDangerous: 'Dangerously skip approvals and the sandbox',
        dangerousWarning: 'This allows all Antigravity tools without prompts or sandboxing. Use only when you trust the task and workspace.',
        advancedTitle: 'Advanced settings',
        advancedHelp: 'These edit the same Profile row as cordis.patch.yml. Saving applies to the next Antigravity child; the plugin is not restarted.',
        providerNameReadonly: 'Provider name: {name} (fixed by the bundle tool row)',
        commandLabel: 'agy executable',
        commandHelp: 'Absolute path, or a name resolved through PATH.',
        modelLabel: 'Model',
        modelHelp: 'A slug from `agy models`. Leave empty to inherit Antigravity settings.',
        modelPlaceholder: 'inherit',
        effortLabel: 'Reasoning effort',
        effortDefault: 'inherit',
        effortHelp: 'Availability depends on the model.',
        agentLabel: 'Custom agent',
        agentHelp: 'A custom agent name from `agy agents`. Leave empty to inherit.',
        agentPlaceholder: 'inherit',
        envLabel: 'Environment variables',
        envHelp: 'Extra variables for the agy process, layered over the scrubbed Host environment.',
        envKey: 'Key',
        envValue: 'Value',
        envAdd: 'Add variable',
        envRemove: 'Remove',
        graceLabel: 'Shutdown grace (ms)',
        graceEof: 'after stdin EOF',
        graceTerminate: 'between termination steps',
        graceHelp: 'How long the CLI may take to flush before it is terminated.',
        advancedSave: 'Save advanced settings',
        restartNote: 'Applies to the next child session.',
        invalidGrace: 'Grace values must be positive whole milliseconds.'
      },
      zh: {
        toggle: '自动将新任务交给 Antigravity',
        help: '开启后，DSH 会提示主模型把每条新任务交给 Antigravity，并转交最终结果。DSH 仍负责调度子智能体；同时会隐藏内置的本地子智能体工具，避免任务被转给本地子智能体。主模型仍可直接回答或使用其他工具。',
        summaryOn: '自动委派已开启。',
        summaryOff: '自动委派已关闭。',
        loading: '正在加载配置…',
        unavailable: '当前 Profile 中没有可用的配置表单。',
        readOnly: '当前 Profile 不允许修改配置。',
        saving: '正在保存…',
        saved: '已保存。',
        saveFailed: '保存失败。请刷新页面后重试。',
        quotaLabel: 'Agy 额度',
        quotaLoading: '正在读取 Agy 额度…',
        quotaUnavailable: 'Agy 额度暂不可用',
        quotaUnavailableHelp: '请检查 Agy CLI 是否已安装并登录。',
        quotaSignIn: '需在终端登录 agy',
        quotaSignInHelp: '请在终端运行 agy login 登录后刷新。',
        toolStatePreparing: '准备中',
        toolStateRunning: '运行中',
        toolStateDone: '已完成',
        toolStateFailed: '失败',
        toolExpand: '展开输出',
        toolCollapse: '收起输出',
        toolArguments: '参数',
        toolExitCode: '退出码 {code}',
        quotaTitle: 'Agy 账号额度',
        quotaLocale: 'zh-CN',
        quotaNextReset: '最早重置：{window} · {absolute}（{relative}）',
        quotaRemaining: '{window} 剩余 {percent}%',
        quotaShort: '{window} {percent}%',
        quotaMobile: 'Agy·{percent}%',
        quotaReset: '下次重置 {relative}（{absolute}）',
        quotaResetExpired: '即将重置（已过期）',
        quotaResetSoon: '即将重置',
        quotaResetExpiredTag: '已过期',
        quotaToday: '今天',
        quotaTomorrow: '明天',
        quotaLastUpdated: '更新于 {time}（{relative}）',
        quotaUpdatedRelative: '更新于 {relative}',
        quotaStale: '缓存数据',
        quotaBadgeTight: '偏紧',
        quotaBadgeLow: '告急',
        quotaWindowFiveHours: '5 小时',
        quotaWindowWeek: '周',
        quotaWindowMonth: '月',
        quotaWindowOther: '限额',
        quotaWindowChipFiveHours: '5 小时窗口',
        quotaWindowChipWeek: '周窗口',
        quotaWindowChipMonth: '月窗口',
        quotaWindowChipOther: '{window}窗口',
        quotaProviderSwitch: '额度来源',
        quotaProviderGemini: 'Gemini',
        quotaProviderClaude: 'Claude',
        quotaProviderOther: '其它',
        permissionMode: 'Antigravity 权限模式',
        permissionModeHelp: '无头运行无法回应审批提示。部分账号不支持 Auto；遇到这种情况时，CLI 会回退到 Default。',
        permissionDefault: 'Default：使用沙箱；需要审批的命令可能无法执行',
        permissionAcceptEdits: 'Accept edits：允许工作区文件编辑；命令仍可能需要审批',
        permissionAuto: 'Auto：在支持的账号上自动审核沙箱命令',
        permissionDangerous: '危险模式：跳过审批与沙箱',
        dangerousWarning: '此模式会无提示、无沙箱地运行所有 Antigravity 工具。仅在完全信任任务和工作区时使用。',
        advancedTitle: '高级设置',
        advancedHelp: '这些值与 cordis.patch.yml 中同一个 Profile 行等价。保存后对之后启动的 Antigravity 子会话生效，不会重启插件。',
        providerNameReadonly: 'Provider 名称：{name}（由 bundle 的工具行固定）',
        commandLabel: 'agy 可执行文件',
        commandHelp: '绝对路径，或通过 PATH 解析的命令名。',
        modelLabel: '模型',
        modelHelp: '取自 `agy models` 的标识。留空表示沿用 Antigravity 自身设置。',
        modelPlaceholder: '沿用默认',
        effortLabel: '推理强度',
        effortDefault: '沿用默认',
        effortHelp: '可用等级取决于模型。',
        agentLabel: '自定义 agent',
        agentHelp: '取自 `agy agents` 的 agent 名称。留空表示沿用默认。',
        agentPlaceholder: '沿用默认',
        envLabel: '环境变量',
        envHelp: '额外传给 agy 进程的变量，叠加在清洗后的 Host 环境之上。',
        envKey: '名称',
        envValue: '值',
        envAdd: '添加变量',
        envRemove: '删除',
        graceLabel: '退出宽限（毫秒）',
        graceEof: 'stdin EOF 后',
        graceTerminate: '终止分级之间',
        graceHelp: 'CLI 在被强制终止前允许的最长刷新时间。',
        advancedSave: '保存高级设置',
        restartNote: '对之后启动的子会话生效。',
        invalidGrace: '宽限值必须是正整数毫秒。'
      },
    }

    const ADVANCED_EFFORTS = ['low', 'medium', 'high', 'xhigh', 'max']
    const MAX_TIMER_DELAY_MS = 2_147_483_647

    const advancedFieldStyle = {
      boxSizing: 'border-box',
      width: '100%',
      maxWidth: '560px',
      padding: '8px 10px',
      border: '1px solid var(--dsw-alias-border-l2)',
      borderRadius: '8px',
      backgroundColor: 'var(--dsw-alias-bg-layer-1)',
      color: 'var(--dsw-alias-label-primary)',
    }

    const advancedLabelStyle = {
      display: 'grid',
      gap: '6px',
      color: 'var(--dsw-alias-label-primary)',
    }

    const advancedHelpStyle = {
      margin: 0,
      color: 'var(--dsw-alias-label-secondary)',
      fontSize: '13px',
      lineHeight: 1.45,
    }

    const advancedButtonStyle = {
      padding: '7px 14px',
      border: '1px solid var(--dsw-alias-border-l2)',
      borderRadius: '8px',
      background: 'transparent',
      color: 'var(--dsw-alias-label-primary)',
      cursor: 'pointer',
      font: 'inherit',
    }

    function AutoDelegateConfig(props) {
      const { view, form, t } = props
      const state = form?.state
      const config = state?.value ?? {}
      const [pending, setPending] = React.useState(false)
      const [draft, setDraft] = React.useState({})
      const [advancedDraft, setAdvancedDraft] = React.useState(undefined)
      const [feedback, setFeedback] = React.useState('')

      React.useEffect(() => {
        setDraft({})
        setAdvancedDraft(undefined)
        setFeedback('')
      }, [state?.revision])

      const enabled = draft.autoDelegate ?? (config.autoDelegate === true)
      const permissionMode = draft.permissionMode ?? config.permissionMode ?? 'default'
      if (view === 'summary') {
        return h('span', { style: { color: 'var(--dsw-alias-label-secondary)' } },
          t(enabled ? 'summaryOn' : 'summaryOff'))
      }
      if (form === undefined || state?.status === 'unavailable') {
        return h('p', {
          role: 'status',
          style: { color: 'var(--dsw-alias-label-secondary)' },
        }, t('unavailable'))
      }
      if (state === undefined || state.status === 'loading') {
        return h('p', {
          role: 'status',
          style: { color: 'var(--dsw-alias-label-secondary)' },
        }, t('loading'))
      }

      const disabled = pending || !state.writable || state.revision === undefined
      const runMutation = (ops) => {
        setPending(true)
        setFeedback('')
        return Promise.resolve()
          .then(() => form.mutate(ops, state.revision))
          .then((accepted) => {
            if (!accepted) {
              setDraft({})
              setAdvancedDraft(undefined)
              setFeedback('saveFailed')
            } else {
              setFeedback('saved')
            }
          })
          .catch(() => {
            setDraft({})
            setAdvancedDraft(undefined)
            setFeedback('saveFailed')
          })
          .finally(() => { setPending(false) })
      }
      const saveField = (field, value) => {
        setDraft(current => ({ ...current, [field]: value }))
        return runMutation([{ op: 'set', path: [field], value }])
      }
      const onChange = (event) => {
        void saveField('autoDelegate', Boolean(event.currentTarget.checked))
      }
      const onPermissionModeChange = (event) => {
        void saveField('permissionMode', event.currentTarget.value)
      }

      // Host values remain authoritative; drafts only hold unsaved edits.
      const current = (key) => (
        advancedDraft !== undefined && Object.hasOwn(advancedDraft, key)
          ? advancedDraft[key]
          : config[key]
      )
      const setAdvancedField = (key, value) => {
        setAdvancedDraft(currentDraft => ({ ...(currentDraft ?? {}), [key]: value }))
      }
      const envRows = advancedDraft?.envRows ?? Object.entries(config.env ?? {})
        .map(([key, value]) => ({ key, value: String(value) }))
      const setEnvRows = (rows) => {
        setAdvancedDraft(currentDraft => ({ ...(currentDraft ?? {}), envRows: rows }))
      }
      const textValue = (key) => {
        const value = current(key)
        return typeof value === 'string' ? value : ''
      }
      const graceValue = (key) => {
        const value = current(key)
        return typeof value === 'number' || typeof value === 'string' ? String(value) : ''
      }

      const saveAdvanced = () => {
        const ops = []
        const command = textValue('command').trim()
        if (command === '') {
          if (config.command !== undefined) ops.push({ op: 'unset', path: ['command'] })
        } else if (command !== config.command) {
          ops.push({ op: 'set', path: ['command'], value: command })
        }
        for (const key of ['model', 'effort', 'agent']) {
          const value = textValue(key).trim()
          if (value === '') {
            if (config[key] !== undefined) ops.push({ op: 'unset', path: [key] })
          } else if (value !== config[key]) {
            ops.push({ op: 'set', path: [key], value })
          }
        }
        const env = {}
        for (const row of envRows) {
          const key = typeof row.key === 'string' ? row.key.trim() : ''
          if (key === '') continue
          env[key] = typeof row.value === 'string' ? row.value : ''
        }
        if (JSON.stringify(env) !== JSON.stringify(config.env ?? {})) {
          ops.push(Object.keys(env).length === 0
            ? { op: 'unset', path: ['env'] }
            : { op: 'set', path: ['env'], value: env })
        }
        for (const key of ['disposeEofGraceMs', 'disposeGraceMs']) {
          const raw = current(key)
          const text = typeof raw === 'number' ? String(raw) : String(raw ?? '').trim()
          if (text === '') {
            if (config[key] !== undefined) ops.push({ op: 'unset', path: [key] })
            continue
          }
          const value = Number(text)
          if (!Number.isInteger(value) || value <= 0 || value > MAX_TIMER_DELAY_MS) {
            setFeedback('invalidGrace')
            return
          }
          if (value !== config[key]) ops.push({ op: 'set', path: [key], value })
        }
        if (ops.length === 0) {
          setFeedback('saved')
          return
        }
        void runMutation(ops)
      }

      const textField = (key, labelKey, helpKey, placeholder) => h('label', { style: advancedLabelStyle },
        h('span', null, t(labelKey)),
        h('input', {
          type: 'text',
          value: textValue(key),
          placeholder: placeholder ?? '',
          disabled,
          'aria-label': t(labelKey),
          onChange: event => { setAdvancedField(key, event.currentTarget.value) },
          style: advancedFieldStyle,
          maxLength: 400,
        }),
        h('span', { style: advancedHelpStyle }, t(helpKey)))

      return h('div', {
        'aria-busy': pending,
        style: { display: 'grid', gap: '8px', padding: '12px 0' },
      },
      h('label', {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          color: 'var(--dsw-alias-label-primary)',
          cursor: disabled ? 'default' : 'pointer',
        },
      },
      h('input', {
        type: 'checkbox',
        role: 'switch',
        checked: enabled,
        disabled,
        'aria-label': t('toggle'),
        onChange,
        style: {
          accentColor: 'var(--dsw-alias-brand-primary)',
          width: '18px',
          height: '18px',
          flex: '0 0 auto',
        },
      }),
      h('span', null, t('toggle'))),
      h('p', { style: advancedHelpStyle }, t('help')),
      h('label', { style: advancedLabelStyle },
        h('span', null, t('permissionMode')),
        h('select', {
          value: permissionMode,
          disabled,
          onChange: onPermissionModeChange,
          'aria-label': t('permissionMode'),
          style: advancedFieldStyle,
        },
        h('option', { value: 'default' }, t('permissionDefault')),
        h('option', { value: 'accept-edits' }, t('permissionAcceptEdits')),
        h('option', { value: 'auto' }, t('permissionAuto')),
        h('option', { value: 'dangerously-skip-permissions' }, t('permissionDangerous')))),
      h('p', { style: advancedHelpStyle }, t('permissionModeHelp')),
      permissionMode === 'dangerously-skip-permissions'
        ? h('p', {
          role: 'alert',
          style: { margin: 0, color: 'var(--dsw-alias-state-warn-primary)' },
        }, t('dangerousWarning'))
        : null,

      h('hr', {
        style: { border: 0, borderTop: '1px solid var(--dsw-alias-border-l2)', margin: '8px 0' },
      }),
      h('h4', { style: { margin: 0, color: 'var(--dsw-alias-label-primary)' } }, t('advancedTitle')),
      h('p', { style: advancedHelpStyle }, t('advancedHelp')),
      h('p', {
        style: { margin: 0, color: 'var(--dsw-alias-label-tertiary)', fontSize: '13px' },
      }, t('providerNameReadonly', { name: typeof config.providerName === 'string' ? config.providerName : 'antigravity' })),
      textField('command', 'commandLabel', 'commandHelp'),
      textField('model', 'modelLabel', 'modelHelp', t('modelPlaceholder')),
      h('label', { style: advancedLabelStyle },
        h('span', null, t('effortLabel')),
        h('select', {
          value: textValue('effort'),
          disabled,
          'aria-label': t('effortLabel'),
          onChange: event => { setAdvancedField('effort', event.currentTarget.value) },
          style: advancedFieldStyle,
        },
        h('option', { value: '' }, t('effortDefault')),
        ...ADVANCED_EFFORTS.map(level => h('option', { key: level, value: level }, level))),
        h('span', { style: advancedHelpStyle }, t('effortHelp'))),
      textField('agent', 'agentLabel', 'agentHelp', t('agentPlaceholder')),

      h('div', { style: { display: 'grid', gap: '6px' } },
        h('span', { style: { color: 'var(--dsw-alias-label-primary)' } }, t('envLabel')),
        ...envRows.map((row, index) => h('div', {
          key: index,
          style: { display: 'flex', gap: '6px', maxWidth: '560px' },
        },
        h('input', {
          type: 'text',
          value: row.key,
          placeholder: t('envKey'),
          disabled,
          'aria-label': t('envKey'),
          onChange: event => {
            const rows = [...envRows]
            rows[index] = { ...row, key: event.currentTarget.value }
            setEnvRows(rows)
          },
          style: { ...advancedFieldStyle, flex: '1 1 40%' },
        }),
        h('input', {
          type: 'text',
          value: row.value,
          placeholder: t('envValue'),
          disabled,
          'aria-label': t('envValue'),
          onChange: event => {
            const rows = [...envRows]
            rows[index] = { ...row, value: event.currentTarget.value }
            setEnvRows(rows)
          },
          style: { ...advancedFieldStyle, flex: '1 1 60%' },
        }),
        h('button', {
          type: 'button',
          disabled,
          onClick: () => { setEnvRows(envRows.filter((_item, position) => position !== index)) },
          style: { ...advancedButtonStyle, flex: '0 0 auto' },
        }, t('envRemove')))),
        h('button', {
          type: 'button',
          disabled,
          onClick: () => { setEnvRows([...envRows, { key: '', value: '' }]) },
          style: { ...advancedButtonStyle, justifySelf: 'start' },
        }, t('envAdd')),
        h('span', { style: advancedHelpStyle }, t('envHelp'))),

      h('div', { style: { display: 'grid', gap: '6px', maxWidth: '560px' } },
        h('span', { style: { color: 'var(--dsw-alias-label-primary)' } }, t('graceLabel')),
        h('div', { style: { display: 'flex', gap: '10px' } },
          h('label', { style: { ...advancedLabelStyle, flex: '1 1 0' } },
            h('span', { style: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, t('graceEof')),
            h('input', {
              type: 'number',
              min: 1,
              max: MAX_TIMER_DELAY_MS,
              step: 1,
              value: graceValue('disposeEofGraceMs'),
              disabled,
              'aria-label': t('graceEof'),
              onChange: event => { setAdvancedField('disposeEofGraceMs', event.currentTarget.value) },
              style: advancedFieldStyle,
            })),
          h('label', { style: { ...advancedLabelStyle, flex: '1 1 0' } },
            h('span', { style: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, t('graceTerminate')),
            h('input', {
              type: 'number',
              min: 1,
              max: MAX_TIMER_DELAY_MS,
              step: 1,
              value: graceValue('disposeGraceMs'),
              disabled,
              'aria-label': t('graceTerminate'),
              onChange: event => { setAdvancedField('disposeGraceMs', event.currentTarget.value) },
              style: advancedFieldStyle,
            }))),
        h('span', { style: advancedHelpStyle }, t('graceHelp'))),

      h('div', { style: { display: 'flex', alignItems: 'center', gap: '12px' } },
        h('button', {
          type: 'button',
          disabled,
          onClick: saveAdvanced,
          style: advancedButtonStyle,
        }, t('advancedSave')),
        h('span', { style: advancedHelpStyle }, t('restartNote'))),

      !state.writable
        ? h('p', {
          role: 'status',
          style: { margin: 0, color: 'var(--dsw-alias-label-secondary)' },
        }, t('readOnly'))
        : null,
      pending
        ? h('p', { role: 'status', style: { margin: 0 } }, t('saving'))
        : feedback === '' ? null : h('p', {
          role: feedback === 'saveFailed' || feedback === 'invalidGrace' ? 'alert' : 'status',
          style: {
            margin: 0,
            color: feedback === 'saveFailed' || feedback === 'invalidGrace'
              ? 'var(--dsw-alias-state-error-primary)'
              : 'var(--dsw-alias-label-secondary)',
          },
        }, t(feedback)))
    }

    const AGY_QUOTA_ROUTE = 'api/xgone/agy-quota'
    // A quota reading is a slow, remote fact: poll every five minutes, only
    // while the page is visible, and stop entirely when it is hidden.
    const AGY_QUOTA_REFRESH_MS = 5 * 60_000
    /** One follow-up read after a restored (stale) snapshot so the background probe lands. */
    const AGY_QUOTA_REVALIDATE_MS = 15_000
    /** Keep relative reset/update times fresh while the quota popover stays open. */
    const AGY_QUOTA_CLOCK_TICK_MS = 30_000
    const ONE_DAY_MS = 24 * 60 * 60_000

    const QUOTA_WINDOW_ORDER = {
      five_hours: 0,
      week: 1,
      month: 2,
      other: 3,
    }

    const QUOTA_PROVIDER_STORAGE_KEY = 'xgone.dsh-subagent-antigravity.quota-provider'
    const DEFAULT_QUOTA_PROVIDER = 'gemini'
    const QUOTA_PROVIDER_ORDER = {
      gemini: 0,
      claude: 1,
      other: 2,
    }
    const quotaProviderListeners = new Set()

    function normalizeQuotaProvider(value) {
      return typeof value === 'string' && Object.hasOwn(QUOTA_PROVIDER_ORDER, value)
        ? value
        : DEFAULT_QUOTA_PROVIDER
    }

    function quotaGroupProvider(group) {
      const name = typeof group === 'string'
        ? group
        : (typeof group?.name === 'string' ? group.name : '')
      if (/gemini/iu.test(name)) return 'gemini'
      if (/claude|gpt/iu.test(name)) return 'claude'
      return 'other'
    }

    function quotaProviderLabel(provider, t) {
      if (provider === 'gemini') return t('quotaProviderGemini')
      if (provider === 'claude') return t('quotaProviderClaude')
      return t('quotaProviderOther')
    }

    function defaultQuotaStorage() {
      try {
        return typeof window !== 'undefined' ? window.localStorage : undefined
      } catch {
        return undefined
      }
    }

    function readQuotaProvider(storage) {
      try {
        const store = arguments.length > 0 ? storage : defaultQuotaStorage()
        if (store === null || store === undefined || typeof store.getItem !== 'function') {
          return DEFAULT_QUOTA_PROVIDER
        }
        return normalizeQuotaProvider(store.getItem(QUOTA_PROVIDER_STORAGE_KEY))
      } catch {
        return DEFAULT_QUOTA_PROVIDER
      }
    }

    function writeQuotaProvider(provider, storage) {
      const normalized = normalizeQuotaProvider(provider)
      try {
        const store = arguments.length > 1 ? storage : defaultQuotaStorage()
        if (store !== null && store !== undefined && typeof store.setItem === 'function') {
          store.setItem(QUOTA_PROVIDER_STORAGE_KEY, normalized)
        }
      } catch {
        // Ignore storage errors (private mode / disabled storage / quota exceeded).
      }
      return normalized
    }

    function subscribeQuotaProvider(listener) {
      quotaProviderListeners.add(listener)
      const onStorage = (event) => {
        if (event === undefined || event === null || event.key === null || event.key === QUOTA_PROVIDER_STORAGE_KEY) {
          listener(readQuotaProvider())
        }
      }
      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        window.addEventListener('storage', onStorage)
      }
      return () => {
        quotaProviderListeners.delete(listener)
        if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
          window.removeEventListener('storage', onStorage)
        }
      }
    }

    function notifyQuotaProvider(provider) {
      for (const listener of quotaProviderListeners) {
        try { listener(provider) } catch { /* ignore listener errors */ }
      }
    }

    function toEpochMs(value, fallback = Date.now()) {
      if (typeof value === 'number' && Number.isFinite(value)) return value
      if (value instanceof Date && Number.isFinite(value.getTime())) return value.getTime()
      if (typeof value === 'string') {
        const parsed = Date.parse(value)
        if (Number.isFinite(parsed)) return parsed
      }
      return fallback
    }

    function resolveQuotaLocale(t, explicitLocale) {
      if (typeof explicitLocale === 'string' && explicitLocale !== '') return explicitLocale
      if (typeof t === 'function') {
        const fromDict = t('quotaLocale')
        if (typeof fromDict === 'string' && fromDict !== '' && fromDict !== 'quotaLocale') return fromDict
      }
      return undefined
    }

    function quotaWindowKey(bucket) {
      if (typeof bucket === 'string' && Object.hasOwn(QUOTA_WINDOW_ORDER, bucket)) return bucket
      const raw = typeof bucket === 'string'
        ? bucket
        : `${bucket?.window ?? ''} ${bucket?.name ?? ''}`
      const key = raw.toLowerCase()
      if (/five.?hour|5.?hours?|5h/u.test(key)) return 'five_hours'
      if (/weekly|week|7.?days?/u.test(key)) return 'week'
      if (/monthly|month|30.?days?/u.test(key)) return 'month'
      return 'other'
    }

    function quotaWindowSortKey(bucket) {
      return QUOTA_WINDOW_ORDER[quotaWindowKey(bucket)] ?? QUOTA_WINDOW_ORDER.other
    }

    function quotaWindowLabel(bucket, t) {
      const key = quotaWindowKey(bucket)
      if (key === 'five_hours') return t('quotaWindowFiveHours')
      if (key === 'week') return t('quotaWindowWeek')
      if (key === 'month') return t('quotaWindowMonth')
      return bucket.window || bucket.name || t('quotaWindowOther')
    }

    function quotaWindowChipLabel(bucket, t) {
      const key = quotaWindowKey(bucket)
      if (key === 'five_hours') return t('quotaWindowChipFiveHours')
      if (key === 'week') return t('quotaWindowChipWeek')
      if (key === 'month') return t('quotaWindowChipMonth')
      const fallback = bucket?.window || bucket?.name || t('quotaWindowOther')
      return t('quotaWindowChipOther', { window: fallback })
    }

    function isSameLocalDay(a, b) {
      return a.getFullYear() === b.getFullYear()
        && a.getMonth() === b.getMonth()
        && a.getDate() === b.getDate()
    }

    function isTomorrowLocalDay(target, nowDate) {
      const tomorrow = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate() + 1)
      return isSameLocalDay(target, tomorrow)
    }

    function formatClockTime(date, locale) {
      return date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    }

    function formatMonthDay(date, locale) {
      return date.toLocaleDateString(locale, { month: 'short', day: 'numeric' })
    }

    function relativeDayWord(offsetDays, t, locale) {
      const key = offsetDays === 0 ? 'quotaToday' : 'quotaTomorrow'
      if (typeof t === 'function') {
        const translated = t(key)
        if (typeof translated === 'string' && translated !== '' && translated !== key) return translated
      }
      const rtfAuto = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
      const word = rtfAuto.format(offsetDays, 'day')
      const resolved = rtfAuto.resolvedOptions().locale ?? ''
      return /^zh/iu.test(resolved) || word.length === 0
        ? word
        : `${word[0].toUpperCase()}${word.slice(1)}`
    }

    function quotaRelative(iso, now = Date.now(), locale) {
      const targetMs = toEpochMs(iso, Number.NaN)
      if (!Number.isFinite(targetMs)) return null
      const nowMs = toEpochMs(now)
      const diffMs = targetMs - nowMs
      const sign = diffMs < 0 ? -1 : 1
      const absMs = Math.abs(diffMs)
      const rtfAlways = new Intl.RelativeTimeFormat(locale, { numeric: 'always' })
      const rtfAuto = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
      const resolved = rtfAlways.resolvedOptions().locale ?? ''
      const isZh = /^zh/iu.test(resolved)

      if (absMs < 1000) {
        return diffMs > 0 ? rtfAlways.format(1, 'second') : rtfAuto.format(0, 'second')
      }
      const absSec = Math.round(absMs / 1000)
      if (absSec < 60) {
        return rtfAlways.format(sign * absSec, 'second')
      }
      const absMin = Math.round(absSec / 60)
      if (absMin < 60) {
        return rtfAlways.format(sign * absMin, 'minute')
      }
      if (absMin < 120) {
        const remMin = absMin - 60
        if (remMin === 0) return rtfAlways.format(sign * 1, 'hour')
        if (isZh) return sign > 0 ? `1小时${remMin}分钟后` : `1小时${remMin}分钟前`
        return sign > 0 ? `in 1h ${remMin}m` : `1h ${remMin}m ago`
      }
      if (absMin < 1440) {
        const absHours = Math.round(absMin / 60)
        if (absHours < 24) return rtfAlways.format(sign * absHours, 'hour')
        return rtfAlways.format(sign * 1, 'day')
      }
      const absDays = Math.max(1, Math.floor(absMin / 1440))
      return rtfAlways.format(sign * absDays, 'day')
    }

    function quotaResetAt(iso, windowKey, now = Date.now(), locale, t) {
      const targetMs = toEpochMs(iso, Number.NaN)
      if (!Number.isFinite(targetMs)) return null
      const target = new Date(targetMs)
      const nowMs = toEpochMs(now)
      const nowDate = new Date(nowMs)
      const key = quotaWindowKey(windowKey)
      const time = formatClockTime(target, locale)
      const isShort = key === 'five_hours' || (key === 'other' && (targetMs - nowMs) <= ONE_DAY_MS)

      if (isShort) {
        if (isSameLocalDay(target, nowDate)) return `${relativeDayWord(0, t, locale)} ${time}`
        if (isTomorrowLocalDay(target, nowDate)) return `${relativeDayWord(1, t, locale)} ${time}`
        return `${formatMonthDay(target, locale)} ${time}`
      }
      const weekday = target.toLocaleDateString(locale, { weekday: 'short' })
      return `${formatMonthDay(target, locale)} ${weekday} ${time}`
    }

    function quotaResetLine(iso, windowKey, now, t, locale) {
      const targetMs = toEpochMs(iso, Number.NaN)
      if (!Number.isFinite(targetMs)) return null
      const nowMs = toEpochMs(now)
      if (targetMs <= nowMs) {
        return { text: t('quotaResetExpired'), expired: true, relative: null, absolute: null }
      }
      const resolvedLocale = resolveQuotaLocale(t, locale)
      const relative = quotaRelative(targetMs, nowMs, resolvedLocale)
      const absolute = quotaResetAt(targetMs, windowKey, nowMs, resolvedLocale, t)
      return {
        text: t('quotaReset', { relative, absolute }),
        expired: false,
        relative,
        absolute,
      }
    }

    function quotaUpdatedInfo(iso, now, t, locale) {
      const targetMs = toEpochMs(iso, Number.NaN)
      if (!Number.isFinite(targetMs)) return null
      const nowMs = toEpochMs(now)
      const target = new Date(targetMs)
      const nowDate = new Date(nowMs)
      const resolvedLocale = resolveQuotaLocale(t, locale)
      const clock = formatClockTime(target, resolvedLocale)
      const time = isSameLocalDay(target, nowDate)
        ? clock
        : `${formatMonthDay(target, resolvedLocale)} ${clock}`
      const relative = quotaRelative(Math.min(targetMs, nowMs), nowMs, resolvedLocale)
      return {
        relativeText: t('quotaUpdatedRelative', { relative }),
        clockText: time,
        fullText: t('quotaLastUpdated', { time, relative }),
        relative,
      }
    }

    function quotaUpdatedLine(iso, now, t, locale) {
      return quotaUpdatedInfo(iso, now, t, locale)?.fullText ?? null
    }

    function quotaTone(fraction) {
      if (fraction < 0.2) return 'var(--dsw-alias-state-error-primary)'
      if (fraction < 0.5) return 'var(--dsw-alias-state-warn-primary)'
      return 'var(--dsw-alias-state-success-primary)'
    }

    function quotaRowEmphasis(fraction) {
      if (fraction === 1) return 'full'
      if (fraction < 0.2) return 'critical'
      if (fraction < 0.5) return 'warn'
      return 'normal'
    }

    function quotaSectionKey(bucket, windowKey) {
      if (windowKey !== 'other') return windowKey
      const raw = (bucket?.window || bucket?.name || 'other').trim().toLowerCase()
      return `other:${raw}`
    }

    function isValidQuotaBucket(bucket) {
      return typeof bucket?.remainingFraction === 'number'
        && Number.isFinite(bucket.remainingFraction)
        && bucket.remainingFraction >= 0
        && bucket.remainingFraction <= 1
    }

    function collectQuotaBuckets(snapshot) {
      if (snapshot === undefined || snapshot === null || snapshot.status === 'unavailable' || !Array.isArray(snapshot.groups)) {
        return []
      }
      return snapshot.groups.flatMap(group => (Array.isArray(group?.buckets) ? group.buckets : [])
        .filter(isValidQuotaBucket)
        .map(bucket => ({ group: group.name ?? 'Agy', bucket })))
    }

    function filterQuotaSnapshot(snapshot, preferredProvider = DEFAULT_QUOTA_PROVIDER) {
      const preferred = normalizeQuotaProvider(preferredProvider)
      if (snapshot === undefined || snapshot === null || snapshot.status === 'unavailable' || !Array.isArray(snapshot.groups)) {
        return {
          snapshot,
          preferredProvider: preferred,
          activeProvider: preferred,
          availableProviders: [],
          fallback: false,
        }
      }
      const present = new Set()
      for (const group of snapshot.groups) {
        if (Array.isArray(group?.buckets) && group.buckets.some(isValidQuotaBucket)) {
          present.add(quotaGroupProvider(group))
        }
      }
      const availableProviders = [...present]
        .sort((a, b) => QUOTA_PROVIDER_ORDER[a] - QUOTA_PROVIDER_ORDER[b])
      if (availableProviders.length === 0) {
        return {
          snapshot,
          preferredProvider: preferred,
          activeProvider: preferred,
          availableProviders: [],
          fallback: false,
        }
      }
      const fallback = !present.has(preferred)
      const activeProvider = fallback ? availableProviders[0] : preferred
      const groups = snapshot.groups.filter(group => quotaGroupProvider(group) === activeProvider)
      return {
        snapshot: { ...snapshot, groups },
        preferredProvider: preferred,
        activeProvider,
        availableProviders,
        fallback,
      }
    }

    function quotaRowsView(snapshot, t, now = Date.now(), locale) {
      const buckets = collectQuotaBuckets(snapshot)
      const nowMs = toEpochMs(now)
      const resolvedLocale = resolveQuotaLocale(t, locale)
      const sectionOrder = new Map()
      return buckets
        .map(({ group, bucket }, index) => {
          const windowKey = quotaWindowKey(bucket)
          const sectionKey = quotaSectionKey(bucket, windowKey)
          if (!sectionOrder.has(sectionKey)) sectionOrder.set(sectionKey, sectionOrder.size)
          const windowChip = quotaWindowChipLabel(bucket, t)
          const resetInfo = typeof bucket.resetTime === 'string'
            ? quotaResetLine(bucket.resetTime, windowKey, nowMs, t, resolvedLocale)
            : null
          const resetPrimary = resetInfo === null
            ? null
            : resetInfo.expired ? t('quotaResetSoon') : resetInfo.relative
          const resetSecondary = resetInfo === null
            ? null
            : resetInfo.expired ? t('quotaResetExpiredTag') : resetInfo.absolute
          return {
            index,
            sortKey: quotaWindowSortKey(bucket),
            sectionRank: sectionOrder.get(sectionKey),
            key: `${group}-${bucket.name ?? bucket.window ?? 'bucket'}-${index}`,
            group,
            windowKey,
            sectionKey,
            windowChip,
            label: `${group} · ${windowChip}`,
            percent: Math.round(bucket.remainingFraction * 100),
            fraction: bucket.remainingFraction,
            full: bucket.remainingFraction === 1,
            emphasis: quotaRowEmphasis(bucket.remainingFraction),
            resetTime: typeof bucket.resetTime === 'string' ? bucket.resetTime : null,
            reset: resetInfo?.text ?? null,
            resetPrimary,
            resetSecondary,
            resetExpired: resetInfo?.expired ?? false,
          }
        })
        .sort((a, b) => a.sortKey - b.sortKey
          || a.sectionRank - b.sectionRank
          || a.fraction - b.fraction
          || a.index - b.index)
        .map(({ index: _index, sortKey: _sortKey, sectionRank: _sectionRank, ...row }) => row)
    }

    function quotaSectionsView(rows, t) {
      if (!Array.isArray(rows) || rows.length === 0) return []
      const grouped = new Map()
      for (const row of rows) {
        const key = row.sectionKey ?? row.windowKey
        let section = grouped.get(key)
        if (section === undefined) {
          section = {
            key,
            windowKey: row.windowKey,
            tier: row.windowKey === 'five_hours' ? 'short' : 'long',
            title: row.windowChip,
            rows: [],
            minFraction: row.fraction,
            tightest: false,
            badge: null,
            badgeText: null,
          }
          grouped.set(key, section)
        }
        section.rows.push(row)
        if (row.fraction < section.minFraction) section.minFraction = row.fraction
      }
      const sections = [...grouped.values()]
      const overallMin = Math.min(...sections.map(section => section.minFraction))
      const tightestSection = overallMin < 0.5
        ? sections.find(section => section.minFraction === overallMin)
        : undefined
      if (tightestSection !== undefined) tightestSection.tightest = true
      for (const section of sections) {
        if (section.minFraction < 0.2) {
          section.badge = 'low'
          section.badgeText = t('quotaBadgeLow')
        } else if (section.tightest && section.minFraction < 0.5) {
          section.badge = 'tight'
          section.badgeText = t('quotaBadgeTight')
        }
      }
      return sections
    }

    function quotaPresentation(snapshot, t, now = Date.now(), locale, preferredProvider = DEFAULT_QUOTA_PROVIDER) {
      const preferred = normalizeQuotaProvider(preferredProvider)
      const empty = (status, reason) => {
        const text = status === 'loading'
          ? t('quotaLoading')
          : reason === 'auth' ? t('quotaSignIn') : t('quotaUnavailable')
        const emptyState = status === 'loading'
          ? 'loading'
          : reason === 'auth' ? 'auth' : 'unavailable'
        return {
          text,
          mobileText: text,
          status,
          reason: reason ?? null,
          emptyState,
          low: false,
          provider: preferred,
          preferredProvider: preferred,
          availableProviders: [],
          providerFallback: false,
          rows: [],
          sections: [],
          nextReset: null,
          updated: null,
          updatedText: null,
        }
      }
      if (snapshot === undefined) return empty('loading')
      if (snapshot === null || snapshot.status === 'unavailable' || !Array.isArray(snapshot.groups)) {
        return empty('unavailable', snapshot?.reason)
      }

      const filtered = filterQuotaSnapshot(snapshot, preferred)
      const buckets = collectQuotaBuckets(filtered.snapshot)
      if (buckets.length === 0) return empty('unavailable')

      const nowMs = toEpochMs(now)
      const resolvedLocale = resolveQuotaLocale(t, locale)
      const windows = new Map()
      for (const item of buckets) {
        const key = `${item.bucket.window ?? ''} ${item.bucket.name ?? ''}`.trim().toLowerCase()
        const previous = windows.get(key)
        if (previous === undefined || item.bucket.remainingFraction < previous.bucket.remainingFraction) windows.set(key, item)
      }
      const unique = [...windows.values()].sort((a, b) => a.bucket.remainingFraction - b.bucket.remainingFraction)
      const compact = unique.slice(0, 2).map(({ bucket }) => t('quotaShort', {
        window: quotaWindowLabel(bucket, t),
        percent: Math.round(bucket.remainingFraction * 100),
      }))
      const stale = snapshot.status === 'stale' ? ` · ${t('quotaStale')}` : ''
      const rows = quotaRowsView(filtered.snapshot, t, nowMs, resolvedLocale)
      const sections = quotaSectionsView(rows, t)

      const earliest = buckets
        .map(({ bucket }) => ({
          bucket,
          resetMs: typeof bucket.resetTime === 'string' ? Date.parse(bucket.resetTime) : Number.NaN,
          windowKey: quotaWindowKey(bucket),
          sortKey: quotaWindowSortKey(bucket),
        }))
        .filter(item => Number.isFinite(item.resetMs) && item.resetMs > nowMs)
        .sort((a, b) => a.resetMs - b.resetMs || a.sortKey - b.sortKey)[0]
      const nextReset = earliest === undefined
        ? null
        : {
          at: earliest.bucket.resetTime,
          windowKey: earliest.windowKey,
          windowLabel: quotaWindowChipLabel(earliest.bucket, t),
          absolute: quotaResetAt(earliest.resetMs, earliest.windowKey, nowMs, resolvedLocale, t),
          relative: quotaRelative(earliest.resetMs, nowMs, resolvedLocale),
        }
      const updated = typeof snapshot.fetchedAt === 'string'
        ? quotaUpdatedInfo(snapshot.fetchedAt, nowMs, t, resolvedLocale)
        : null
      const updatedText = updated?.fullText ?? null

      // Narrow viewports have no room for per-window labels; show the tightest
      // remaining percentage only, with the full reading kept for the panel.
      const worstPercent = Math.round(unique[0].bucket.remainingFraction * 100)
      return {
        text: `${t('quotaLabel')} ${compact.join(' · ')}${stale}`,
        mobileText: t('quotaMobile', { percent: worstPercent }),
        status: snapshot.status === 'stale' ? 'stale' : 'ready',
        reason: null,
        emptyState: null,
        low: unique[0].bucket.remainingFraction <= 0.1,
        provider: filtered.activeProvider,
        preferredProvider: filtered.preferredProvider,
        availableProviders: filtered.availableProviders,
        providerFallback: filtered.fallback,
        rows,
        sections,
        nextReset,
        updated,
        updatedText,
      }
    }

    function QuotaBarRow({ row }) {
      const emphasis = row.emphasis ?? quotaRowEmphasis(row.fraction)
      const isUrgent = emphasis === 'critical' || emphasis === 'warn'
      const isFull = emphasis === 'full'
      return h('div', {
        'data-emphasis': emphasis,
        'data-window': row.windowKey,
        style: { display: 'flex', flexDirection: 'column', gap: isFull ? '3px' : '5px' },
      },
      h('div', {
        style: {
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: '8px',
          minWidth: 0,
        },
      },
      h('span', {
        title: row.group,
        style: {
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          minWidth: 0,
          flex: '1 1 auto',
          fontSize: '12px',
          lineHeight: '16px',
          fontWeight: isUrgent ? 500 : 400,
          color: isFull ? 'var(--dsw-alias-label-secondary)' : 'var(--dsw-alias-label-primary)',
        },
      }, row.group),
      h('span', {
        style: {
          flex: 'none',
          fontVariantNumeric: 'tabular-nums',
          fontSize: isUrgent ? '13px' : isFull ? '11px' : '12px',
          lineHeight: '16px',
          fontWeight: isUrgent ? 600 : 500,
          color: isUrgent
            ? quotaTone(row.fraction)
            : isFull ? 'var(--dsw-alias-label-tertiary)' : 'var(--dsw-alias-label-secondary)',
        },
      }, `${row.percent}%`)),
      h('div', {
        role: 'progressbar',
        'aria-valuemin': 0,
        'aria-valuemax': 100,
        'aria-valuenow': row.percent,
        'aria-label': row.label,
        style: {
          height: isUrgent ? '5px' : isFull ? '3px' : '4px',
          borderRadius: '999px',
          overflow: 'hidden',
          background: 'var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.14))',
        },
      }, h('div', {
        style: {
          width: `${row.percent}%`,
          height: '100%',
          borderRadius: '999px',
          background: quotaTone(row.fraction),
          opacity: isFull ? 0.35 : isUrgent ? 1 : 0.85,
          transition: 'width 200ms ease',
        },
      })),
      row.resetPrimary === null ? null : h('div', {
        'data-reset-muted': isFull ? 'true' : undefined,
        'data-reset-expired': row.resetExpired ? 'true' : undefined,
        title: row.reset ?? undefined,
        style: {
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          columnGap: '8px',
          rowGap: '2px',
          fontSize: '11px',
          lineHeight: '15px',
          fontVariantNumeric: 'tabular-nums',
        },
      },
      h('span', {
        style: {
          display: 'inline-flex',
          alignItems: 'baseline',
          gap: '4px',
          minWidth: 0,
          fontWeight: isUrgent ? 500 : 400,
          color: row.resetExpired
            ? 'var(--dsw-alias-state-warn-primary)'
            : isFull ? 'var(--dsw-alias-label-tertiary)' : 'var(--dsw-alias-label-secondary)',
        },
      },
      h('span', { 'aria-hidden': 'true', style: { fontSize: '10px', opacity: 0.75 } }, '↻'),
      h('span', null, row.resetPrimary)),
      row.resetSecondary === null ? null : h('span', {
        style: {
          flex: 'none',
          color: 'var(--dsw-alias-label-tertiary)',
          opacity: isFull ? 0.85 : 1,
        },
      }, row.resetSecondary)))
    }

    function QuotaSection({ section, divider = false }) {
      const isShort = section.tier === 'short'
      const markerStyle = isShort
        ? {
          flex: 'none',
          width: '6px',
          height: '6px',
          borderRadius: '999px',
          background: section.badge === 'low'
            ? 'var(--dsw-alias-state-error-primary)'
            : 'var(--dsw-alias-brand-primary, var(--dsw-alias-label-primary))',
        }
        : {
          flex: 'none',
          boxSizing: 'border-box',
          width: '6px',
          height: '6px',
          borderRadius: section.windowKey === 'week' ? '999px' : '2px',
          border: '1.5px solid var(--dsw-alias-label-tertiary)',
          background: 'transparent',
        }

      return h('section', {
        'data-quota-section': section.key,
        'data-window': section.windowKey,
        'data-window-tier': section.tier,
        'data-tightest': section.tightest ? 'true' : undefined,
        style: isShort
          ? {
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '10px',
            borderRadius: '10px',
            background: 'var(--dsw-alias-bg-layer-1, rgba(127, 127, 127, 0.06))',
            border: '1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.14))',
          }
          : {
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: divider ? '10px 2px 0' : '2px 2px 0',
            borderTop: divider ? '1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.14))' : 'none',
          },
      },
      h('div', {
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          minWidth: 0,
        },
      },
      h('div', {
        style: { display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0, flex: '1 1 auto' },
      },
      h('span', { 'aria-hidden': 'true', style: markerStyle }),
      h('span', {
        title: section.title,
        style: {
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          minWidth: 0,
          fontSize: '11px',
          lineHeight: '16px',
          letterSpacing: '0.01em',
          fontWeight: isShort ? 600 : 500,
          color: isShort ? 'var(--dsw-alias-label-primary)' : 'var(--dsw-alias-label-secondary)',
        },
      }, section.title)),
      section.badgeText === null ? null : h('span', {
        'data-section-badge': section.badge,
        style: {
          flex: 'none',
          padding: '0 6px',
          borderRadius: '999px',
          background: 'var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.12))',
          color: section.badge === 'low'
            ? 'var(--dsw-alias-state-error-primary)'
            : 'var(--dsw-alias-state-warn-primary)',
          fontSize: '10px',
          fontWeight: 600,
          lineHeight: '16px',
          whiteSpace: 'nowrap',
        },
      }, section.badgeText)),
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px' } },
        ...section.rows.map(row => h(QuotaBarRow, { key: row.key, row }))))
    }

    function QuotaEmptyState({ view, t }) {
      const helpKey = view.emptyState === 'auth'
        ? 'quotaSignInHelp'
        : view.emptyState === 'unavailable' ? 'quotaUnavailableHelp' : null
      return h('div', {
        role: 'status',
        'data-empty-state': view.emptyState,
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          padding: '10px',
          borderRadius: '10px',
          background: 'var(--dsw-alias-bg-layer-1, rgba(127, 127, 127, 0.06))',
          border: '1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.14))',
        },
      },
      h('div', {
        style: {
          fontSize: '12px',
          lineHeight: '17px',
          fontWeight: view.emptyState === 'loading' ? 400 : 500,
          color: view.emptyState === 'loading'
            ? 'var(--dsw-alias-label-secondary)'
            : 'var(--dsw-alias-label-primary)',
        },
      }, view.text),
      helpKey === null ? null : h('div', {
        style: {
          fontSize: '11px',
          lineHeight: '16px',
          color: 'var(--dsw-alias-label-tertiary)',
        },
      }, t(helpKey)))
    }

    function QuotaProviderSwitch({ providers, activeProvider, onSelect, t }) {
      if (!Array.isArray(providers) || providers.length <= 1) return null
      return h('div', {
        style: {
          flex: 'none',
          padding: '0 14px 8px',
        },
      },
      h('div', {
        role: 'group',
        'aria-label': t('quotaProviderSwitch'),
        'data-quota-provider-switch': 'true',
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: '2px',
          padding: '2px',
          borderRadius: '8px',
          background: 'var(--dsw-alias-bg-layer-1, rgba(127, 127, 127, 0.06))',
          border: '1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.14))',
        },
      },
      ...providers.map((provider) => {
        const active = provider === activeProvider
        const label = quotaProviderLabel(provider, t)
        return h('button', {
          key: provider,
          type: 'button',
          'data-provider': provider,
          'aria-pressed': active,
          title: label,
          onClick: () => {
            if (typeof onSelect === 'function') onSelect(provider)
          },
          style: {
            flex: '1 1 0',
            minWidth: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            padding: '4px 8px',
            borderRadius: '6px',
            border: active
              ? '1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.16))'
              : '1px solid transparent',
            background: active
              ? 'var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-layer-2))'
              : 'transparent',
            color: active
              ? 'var(--dsw-alias-label-primary)'
              : 'var(--dsw-alias-label-secondary)',
            fontFamily: 'inherit',
            fontSize: '11px',
            lineHeight: '16px',
            fontWeight: active ? 600 : 500,
            cursor: 'pointer',
            transition: 'background 150ms ease, color 150ms ease',
          },
        }, label)
      })))
    }

    function QuotaPanel({ view, t, panelRef, pos, onSelectProvider }) {
      const hasSections = Array.isArray(view.sections) && view.sections.length > 0
      const hasProviderSwitch = Array.isArray(view.availableProviders) && view.availableProviders.length > 1
      return h('div', {
        ref: panelRef,
        role: 'dialog',
        'aria-label': t('quotaTitle'),
        'data-quota-status': view.status,
        'data-quota-provider': view.provider ?? undefined,
        style: {
          position: 'fixed',
          left: `${pos.left}px`,
          top: `${pos.top}px`,
          width: `${pos.width}px`,
          transform: pos.transform,
          zIndex: 2147483000,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: `${pos.maxHeight}px`,
          overflow: 'hidden',
          border: '1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.16))',
          borderRadius: 'var(--dsw-radius-lg, 12px)',
          background: 'var(--dsw-specific-menu)',
          backdropFilter: 'var(--dsw-menu-backdrop-filter)',
          boxShadow: 'var(--dsw-elevation-prominent)',
          color: 'var(--dsw-alias-label-secondary)',
          fontSize: '12px',
          lineHeight: '18px',
        },
      },
      h('div', {
        'data-quota-header': 'true',
        style: {
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          padding: '12px 14px 8px',
          minWidth: 0,
        },
      },
      h('div', {
        style: {
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          minWidth: 0,
          fontSize: '13px',
          lineHeight: '18px',
          fontWeight: 600,
          color: 'var(--dsw-alias-label-primary)',
        },
      }, t('quotaTitle')),
      view.status === 'stale' ? h('span', {
        'data-quota-stale': 'true',
        style: {
          flex: 'none',
          padding: '0 6px',
          borderRadius: '999px',
          background: 'var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.12))',
          color: 'var(--dsw-alias-state-warn-primary)',
          fontSize: '10px',
          fontWeight: 600,
          lineHeight: '16px',
          whiteSpace: 'nowrap',
        },
      }, t('quotaStale')) : null),
      hasProviderSwitch ? h(QuotaProviderSwitch, {
        providers: view.availableProviders,
        activeProvider: view.provider,
        onSelect: onSelectProvider,
        t,
      }) : null,
      h('div', {
        'data-quota-body': 'true',
        style: {
          flex: '1 1 auto',
          minHeight: 0,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          padding: '2px 14px 12px',
        },
      },
      ...(hasSections
        ? view.sections.map((section, index) => h(QuotaSection, {
          key: section.key,
          section,
          divider: index > 0 && section.tier !== 'short' && view.sections[index - 1].tier !== 'short',
        }))
        : [h(QuotaEmptyState, { key: 'empty', view, t })])),
      view.updated === null ? null : h('div', {
        'data-quota-footer': 'true',
        title: view.updated.fullText,
        style: {
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          padding: '8px 14px 10px',
          borderTop: '1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.14))',
          fontSize: '11px',
          lineHeight: '15px',
          color: 'var(--dsw-alias-label-tertiary)',
          fontVariantNumeric: 'tabular-nums',
        },
      },
      h('span', {
        style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 },
      }, view.updated.relativeText),
      h('span', { style: { flex: 'none' } }, view.updated.clockText)))
    }

    /** Phones and other narrow surfaces get a one-number quota reading. */
    const NARROW_QUERY = '(max-width: 480px)'

    function useNarrowViewport() {
      const [narrow, setNarrow] = React.useState(() => (
        typeof window !== 'undefined' && typeof window.matchMedia === 'function'
          ? window.matchMedia(NARROW_QUERY).matches
          : false
      ))
      React.useEffect(() => {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined
        const query = window.matchMedia(NARROW_QUERY)
        const onChange = () => { setNarrow(query.matches) }
        setNarrow(query.matches)
        if (typeof query.addEventListener === 'function') {
          query.addEventListener('change', onChange)
          return () => { query.removeEventListener('change', onChange) }
        }
        query.addListener(onChange)
        return () => { query.removeListener(onChange) }
      }, [])
      return narrow
    }

    function AgyQuotaDock({ t }) {
      const [snapshot, setSnapshot] = React.useState(undefined)
      const [provider, setProvider] = React.useState(() => readQuotaProvider())
      const [open, setOpen] = React.useState(false)
      const [clockTick, setClockTick] = React.useState(0)
      const narrow = useNarrowViewport()
      const [pos, setPos] = React.useState(null)
      const anchorRef = React.useRef(null)
      const panelRef = React.useRef(null)

      React.useEffect(() => subscribeQuotaProvider(setProvider), [])

      const selectProvider = (nextProvider) => {
        const persisted = writeQuotaProvider(nextProvider)
        setProvider(persisted)
        notifyQuotaProvider(persisted)
      }

      React.useEffect(() => {
        let disposed = false
        let inFlight = false
        let controller
        let revalidate
        const refresh = async () => {
          if (disposed || inFlight) return
          if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
          inFlight = true
          const current = new AbortController()
          controller = current
          try {
            const response = await fetch(AGY_QUOTA_ROUTE, {
              method: 'GET',
              cache: 'no-store',
              credentials: 'same-origin',
              signal: current.signal,
            })
            if (!response.ok) throw new Error(`quota route returned ${response.status}`)
            const value = await response.json()
            if (!disposed && ['ready', 'stale', 'unavailable'].includes(value?.status)) {
              setSnapshot(value)
              // A restored disk snapshot answers immediately; one delayed read
              // picks up the fresh probe that started behind it.
              if (value.status === 'stale' && revalidate === undefined) {
                revalidate = setTimeout(() => {
                  revalidate = undefined
                  void refresh()
                }, AGY_QUOTA_REVALIDATE_MS)
              }
            } else if (!disposed) setSnapshot({ status: 'unavailable' })
          } catch (error) {
            if (!disposed && error?.name !== 'AbortError') setSnapshot({ status: 'unavailable' })
          } finally {
            inFlight = false
            if (controller === current) controller = undefined
          }
        }
        const onVisibilityChange = () => {
          if (document.visibilityState === 'visible') void refresh()
        }
        void refresh()
        const interval = setInterval(() => { void refresh() }, AGY_QUOTA_REFRESH_MS)
        if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVisibilityChange)
        return () => {
          disposed = true
          clearInterval(interval)
          if (revalidate !== undefined) clearTimeout(revalidate)
          if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVisibilityChange)
          controller?.abort()
        }
      }, [])

      React.useEffect(() => {
        if (!open) return undefined
        const timer = setInterval(() => { setClockTick(value => value + 1) }, AGY_QUOTA_CLOCK_TICK_MS)
        return () => { clearInterval(timer) }
      }, [open])

      void clockTick
      const view = quotaPresentation(snapshot, t, Date.now(), undefined, provider)
      const rowsLength = view.rows.length

      const place = () => {
        const el = anchorRef.current
        if (el === null) return null
        const rect = el.getBoundingClientRect()
        const width = Math.min(304, Math.max(200, window.innerWidth - 24))
        const left = Math.min(Math.max(8, rect.left), Math.max(8, window.innerWidth - width - 8))
        // Prefer opening upward and pin the panel's BOTTOM above the trigger, so an
        // unknown rendered height can never overlap the dock. Fall back downward
        // only when there is not enough room above.
        const above = rect.top > 200
        const top = above ? rect.top - 8 : rect.bottom + 8
        const transform = above ? 'translateY(-100%)' : 'none'
        const maxHeight = above
          ? Math.max(120, rect.top - 16)
          : Math.max(120, window.innerHeight - rect.bottom - 16)
        return { left, top, width, transform, maxHeight }
      }

      // Click/tap opens; outside pointerdown, Escape, resize and scroll close or reposition.
      React.useEffect(() => {
        if (!open) return undefined
        const reposition = () => { const next = place(); if (next !== null) setPos(next) }
        const onPointerDown = event => {
          const anchor = anchorRef.current
          const panel = panelRef.current
          if (anchor?.contains(event.target) || panel?.contains(event.target)) return
          setOpen(false)
        }
        const onKeyDown = event => {
          if (event.key === 'Escape') setOpen(false)
        }
        window.addEventListener('resize', reposition)
        window.addEventListener('scroll', reposition, true)
        document.addEventListener('pointerdown', onPointerDown, true)
        document.addEventListener('keydown', onKeyDown)
        return () => {
          window.removeEventListener('resize', reposition)
          window.removeEventListener('scroll', reposition, true)
          document.removeEventListener('pointerdown', onPointerDown, true)
          document.removeEventListener('keydown', onKeyDown)
        }
      }, [open, rowsLength])

      const toggle = () => {
        if (open) { setOpen(false); return }
        const next = place()
        if (next === null) return
        setPos(next)
        setOpen(true)
      }

      const pill = h('button', {
        ref: anchorRef,
        type: 'button',
        'data-agy-quota': view.status,
        'data-agy-provider': view.provider,
        'aria-label': view.text,
        title: narrow ? view.text : undefined,
        'aria-haspopup': 'dialog',
        'aria-expanded': open,
        onClick: toggle,
        onKeyDown: event => { if (event.key === 'Escape') setOpen(false) },
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          boxSizing: 'border-box',
          maxWidth: '100%',
          // The shipped ContextMeter renders after the dock slot; order lifts this
          // pill past it so the quota reading sits at the row's right edge.
          order: 999,
          padding: '1px 8px',
          border: 'none',
          borderRadius: 'var(--dsw-radius-sm)',
          background: open ? 'var(--dsw-alias-interactive-bg-hover)' : 'transparent',
          color: open ? 'var(--dsw-alias-label-secondary)' : 'var(--dsw-alias-label-tertiary)',
          fontSize: 'calc(var(--dsh-content-font-size-secondary, 13px) - 1px)',
          fontVariantNumeric: 'tabular-nums',
          lineHeight: 'calc(20px + var(--dsh-content-font-delta-secondary, 0px))',
          whiteSpace: 'nowrap',
          cursor: 'pointer',
        },
      }, narrow ? view.mobileText : view.text)

      const panel = open && pos !== null
        ? createPortal(h(QuotaPanel, { view, t, panelRef, pos, onSelectProvider: selectProvider }), document.body)
        : null

      return h(React.Fragment, null, pill, panel)
    }

    /**
     * One Antigravity CLI tool step inside the child Session transcript. The
     * DSH web client only knows its own built-in tool names, so a custom tool
     * would otherwise render as a bare "tool call · name · id" row. This keyed
     * view shows the native command and its real output.
     */
    const toolKindGlyphs = {
      execute: '$',
      read: '▤',
      edit: '✎',
      delete: '⌫',
      move: '⇄',
      search: '⌕',
      fetch: '↧',
      other: '·',
    }

    function agyReadArg(block, name) {
      try {
        const text = block && block.args && typeof block.args.text === 'function' ? block.args.text(name) : undefined
        return typeof text === 'string' ? text : ''
      } catch {
        return ''
      }
    }

    function agyParseJson(text) {
      if (typeof text !== 'string' || text === '') return undefined
      try {
        return JSON.parse(text)
      } catch {
        return undefined
      }
    }

    /**
     * One Antigravity CLI tool step inside the child Session transcript. The
     * DSH web client only classifies its own built-in tool names, so a custom
     * recorder would render as a bare "tool call · name · id" row. This keyed
     * view shows the native command, its state, duration, exit code, the file it
     * touched (openable) and the CLI's real output.
     */
    function AgyProgressRow({ block, phase, t, openFile, cwd }) {
      const [open, setOpen] = React.useState(false)
      const title = agyReadArg(block, 'title')
      const rawInputText = agyReadArg(block, 'rawInputText')
      const meta = phase === 'result' && block && typeof block.meta === 'object' && block.meta !== null
        ? block.meta
        : undefined
      const kind = meta && typeof meta.kind === 'string' ? meta.kind : agyReadArg(block, 'kind') || 'other'
      const failed = Boolean(block && block.isError) || meta?.status === 'failed'
      const state = phase === 'preparing' ? 'preparing'
        : phase === 'start' ? 'running'
          : failed ? 'failed' : 'done'
      const output = phase === 'result' && block && Array.isArray(block.content)
        ? block.content
          .filter(item => item && item.type === 'text' && typeof item.text === 'string')
          .map(item => item.text)
          .join('\n')
          .trim()
        : ''
      const parameters = agyParseJson(rawInputText)
      const fallbackPath = parameters !== null && typeof parameters === 'object'
        ? ['Path', 'path', 'file_path', 'FilePath', 'AbsolutePath', 'DirectoryPath', 'TargetFile']
          .map(key => parameters[key])
          .find(value => typeof value === 'string' && value.trim() !== '')
        : undefined
      const path = meta && typeof meta.path === 'string' && meta.path.trim() !== ''
        ? meta.path
        : fallbackPath
      const summary = typeof path === 'string' && typeof cwd === 'string' && cwd !== '' && path.startsWith(cwd)
        ? `.${path.slice(cwd.length) === '' ? '/' : path.slice(cwd.length)}`
        : path
      const duration = meta && typeof meta.durationSeconds === 'number'
        ? `${meta.durationSeconds < 10 ? meta.durationSeconds.toFixed(1) : Math.round(meta.durationSeconds)}s`
        : ''
      const exitCode = meta && Number.isInteger(meta.exitCode) ? meta.exitCode : undefined
      const stateKey = {
        preparing: 'toolStatePreparing',
        running: 'toolStateRunning',
        failed: 'toolStateFailed',
        done: 'toolStateDone',
      }[state]
      const stateText = t(stateKey)
      const glyph = toolKindGlyphs[kind] ?? toolKindGlyphs.other
      const expanded = open || state === 'failed'
      const bodyBlocks = []
      if (expanded) {
        if (rawInputText !== '') {
          bodyBlocks.push(h('div', { key: 'args', style: { display: 'flex', gap: '6px' } },
            h('span', { style: { flex: 'none', fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)' } }, t('toolArguments')),
            h('pre', {
              style: {
                margin: 0, minWidth: 0, fontSize: '11px', lineHeight: '16px',
                whiteSpace: 'pre-wrap', wordBreak: 'break-word',
                color: 'var(--dsw-alias-label-tertiary)',
              },
            }, rawInputText)))
        }
        if (output !== '') {
          bodyBlocks.push(h('pre', {
            key: 'out',
            style: {
              margin: 0,
              padding: '8px 10px',
              borderRadius: '6px',
              background: 'var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.08))',
              color: 'var(--dsw-alias-label-secondary)',
              fontSize: '11px',
              lineHeight: '16px',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              maxHeight: '240px',
              overflow: 'auto',
            },
          }, output))
        }
      }
      const canExpand = output !== '' || rawInputText !== ''
      return h('div', {
        'data-tool': 'agy_progress',
        'data-state': state,
        style: { display: 'flex', flexDirection: 'column', gap: '6px', width: '100%', minWidth: 0 },
      },
      h('button', {
        type: 'button',
        onClick: canExpand ? () => setOpen(value => !value) : undefined,
        'aria-expanded': canExpand ? expanded : undefined,
        style: {
          display: 'flex', alignItems: 'baseline', gap: '8px', width: '100%', minWidth: 0,
          padding: 0, border: 0, background: 'transparent', textAlign: 'left',
          cursor: canExpand ? 'pointer' : 'default',
          color: 'var(--dsw-alias-label-primary)',
          fontSize: 'calc(var(--dsh-content-font-size-secondary, 13px) - 1px)',
        },
      },
      h('span', {
        'aria-hidden': 'true',
        style: {
          flex: 'none',
          width: '10px',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          color: state === 'failed'
            ? 'var(--dsw-alias-state-error-primary, #e5484d)'
            : 'var(--dsw-alias-label-tertiary)',
        },
      }, glyph),
      h('span', {
        style: {
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0,
        },
      }, title === '' ? 'Antigravity tool' : title),
      summary === undefined ? null : h('span', {
        style: {
          flex: 'none', fontSize: '11px',
          color: 'var(--dsw-alias-label-tertiary)',
        },
      }, summary),
      h('span', {
        style: {
          flex: 'none', fontSize: '11px',
          color: state === 'failed'
            ? 'var(--dsw-alias-state-error-primary, #e5484d)'
            : 'var(--dsw-alias-label-tertiary)',
        },
      }, stateText),
      duration === '' ? null : h('span', {
        style: { flex: 'none', fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)', fontVariantNumeric: 'tabular-nums' },
      }, duration),
      exitCode === undefined ? null : h('span', {
        style: {
          flex: 'none', fontSize: '11px', fontVariantNumeric: 'tabular-nums',
          color: exitCode === 0
            ? 'var(--dsw-alias-state-success-primary, #46a758)'
            : 'var(--dsw-alias-state-error-primary, #e5484d)',
        },
      }, t('toolExitCode', { code: exitCode })),
      canExpand ? h('span', {
        style: { marginLeft: 'auto', flex: 'none', fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)' },
      }, expanded ? t('toolCollapse') : t('toolExpand')) : null),
      typeof path === 'string' && typeof openFile === 'function'
        ? h('button', {
          type: 'button',
          onClick: () => { openFile(path) },
          style: {
            alignSelf: 'flex-start',
            padding: 0,
            border: 0,
            background: 'transparent',
            cursor: 'pointer',
            fontSize: '11px',
            color: 'var(--dsw-alias-label-tertiary)',
            textDecoration: 'underline',
            textUnderlineOffset: '2px',
          },
        }, summary ?? path)
        : null,
      ...bodyBlocks)
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        for (const [language, dictionary] of Object.entries(dictionaries)) {
          ctx.effect(() => ctx.locale.register(NAMESPACE, language, dictionary),
            `@xgone/dsh-subagent-antigravity.locale.${language}`)
        }
        for (const packageName of [PACKAGE, LEGACY_PACKAGE]) {
          ctx.effect(() => ctx.slots.inject('plugins.row.config', () => ctx.slots.register({
            name: 'plugins.row.config',
            key: `${packageName}#${ROW_ID}`,
            locale: NAMESPACE,
          }, AutoDelegateConfig)), `@xgone/dsh-subagent-antigravity.config-ui:${packageName}`)
        }
        ctx.effect(() => ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'xgone-antigravity-quota',
          order: 2,
          locale: NAMESPACE,
        }, AgyQuotaDock)), '@xgone/dsh-subagent-antigravity.quota-ui')
        ctx.effect(() => ctx.slots.inject('tool.call.toolview', () => ctx.slots.register({
          name: 'tool.call.toolview',
          key: 'agy_progress',
          locale: NAMESPACE,
        }, AgyProgressRow)), '@xgone/dsh-subagent-antigravity.toolview')
      },
      // Test-only export for unit-testing pure quota formatting, provider filtering, and persistence helpers.
      __test: {
        dictionaries,
        QUOTA_PROVIDER_STORAGE_KEY,
        DEFAULT_QUOTA_PROVIDER,
        normalizeQuotaProvider,
        quotaGroupProvider,
        quotaProviderLabel,
        readQuotaProvider,
        writeQuotaProvider,
        filterQuotaSnapshot,
        quotaWindowKey,
        quotaWindowSortKey,
        quotaWindowLabel,
        quotaWindowChipLabel,
        quotaRelative,
        quotaResetAt,
        quotaResetLine,
        quotaUpdatedInfo,
        quotaUpdatedLine,
        quotaRowEmphasis,
        quotaRowsView,
        quotaSectionsView,
        quotaPresentation,
        QuotaBarRow,
        QuotaSection,
        QuotaEmptyState,
        QuotaProviderSwitch,
        QuotaPanel,
      },
    }
  },
})
