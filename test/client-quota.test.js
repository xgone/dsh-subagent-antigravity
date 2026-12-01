import test from 'node:test'
import assert from 'node:assert/strict'

function loadClientModule() {
  const hadWindow = Object.prototype.hasOwnProperty.call(globalThis, 'window')
  const previousWindow = globalThis.window
  let plugin
  const React = {
    Fragment: Symbol('Fragment'),
    createElement(type, props, ...children) {
      return { type, props: props ?? {}, children }
    },
    useState(initial) {
      return [typeof initial === 'function' ? initial() : initial, () => {}]
    },
    useEffect() {},
    useRef(current) { return { current } },
  }
  const stubRequire = (id) => {
    if (id === 'react') return React
    if (id === 'react-dom') return { createPortal: node => node }
    throw new Error(`unexpected require: ${id}`)
  }
  globalThis.window = {
    __ModuleLoader__: {
      load({ factory }) {
        plugin = factory(stubRequire)
      },
    },
  }
  return import('../src/client.js')
    .then(() => {
      assert.ok(plugin?.__test, 'client plugin should expose __test helpers')
      return plugin.__test
    })
    .finally(() => {
      if (hadWindow) globalThis.window = previousWindow
      else delete globalThis.window
    })
}

const helpersPromise = loadClientModule()

function makeTranslator(dictionaries, lang) {
  const dict = dictionaries[lang]
  return (key, vars = {}) => dict[key].replace(/\{(\w+)\}/gu, (_, name) => String(vars[name] ?? ''))
}

test('quotaRelative selects seconds, minutes, hours (with minutes under 2h), and days in zh and en', async () => {
  const { quotaRelative } = await helpersPromise
  const now = new Date(2026, 11, 1, 11, 31, 0).getTime()
  const at = (deltaMs) => new Date(now + deltaMs).toISOString()

  // Under 60 seconds (future, past, zero, sub-second)
  assert.equal(quotaRelative(at(0), now, 'zh-CN'), '现在')
  assert.equal(quotaRelative(at(0), now, 'en'), 'now')
  assert.equal(quotaRelative(at(400), now, 'zh-CN'), '1秒钟后')
  assert.equal(quotaRelative(at(400), now, 'en'), 'in 1 second')
  assert.equal(quotaRelative(at(30_000), now, 'zh-CN'), '30秒钟后')
  assert.equal(quotaRelative(at(30_000), now, 'en'), 'in 30 seconds')
  assert.equal(quotaRelative(at(-30_000), now, 'zh-CN'), '30秒钟前')
  assert.equal(quotaRelative(at(-30_000), now, 'en'), '30 seconds ago')
  // 59.6s promotes to 1 minute cleanly
  assert.equal(quotaRelative(at(59_600), now, 'zh-CN'), '1分钟后')
  assert.equal(quotaRelative(at(59_600), now, 'en'), 'in 1 minute')

  // Under 60 minutes
  assert.equal(quotaRelative(at(58 * 60_000), now, 'zh-CN'), '58分钟后')
  assert.equal(quotaRelative(at(58 * 60_000), now, 'en'), 'in 58 minutes')
  assert.equal(quotaRelative(at(-2 * 60_000), now, 'zh-CN'), '2分钟前')
  assert.equal(quotaRelative(at(-2 * 60_000), now, 'en'), '2 minutes ago')

  // 1 hour to under 2 hours (compound hours + minutes)
  assert.equal(quotaRelative(at(60 * 60_000), now, 'zh-CN'), '1小时后')
  assert.equal(quotaRelative(at(60 * 60_000), now, 'en'), 'in 1 hour')
  assert.equal(quotaRelative(at(85 * 60_000), now, 'zh-CN'), '1小时25分钟后')
  assert.equal(quotaRelative(at(85 * 60_000), now, 'en'), 'in 1h 25m')
  assert.equal(quotaRelative(at(-75 * 60_000), now, 'zh-CN'), '1小时15分钟前')
  assert.equal(quotaRelative(at(-75 * 60_000), now, 'en'), '1h 15m ago')

  // 2 hours to under 24 hours
  assert.equal(quotaRelative(at(125 * 60_000), now, 'zh-CN'), '2小时后')
  assert.equal(quotaRelative(at(125 * 60_000), now, 'en'), 'in 2 hours')
  assert.equal(quotaRelative(at((23 * 60 + 40) * 60_000), now, 'zh-CN'), '1天后')
  assert.equal(quotaRelative(at((23 * 60 + 40) * 60_000), now, 'en'), 'in 1 day')

  // 24 hours and above
  assert.equal(quotaRelative(at(24 * 60 * 60_000), now, 'zh-CN'), '1天后')
  assert.equal(quotaRelative(at(24 * 60 * 60_000), now, 'en'), 'in 1 day')
  // Dec 1 11:31 -> Dec 3 23:52 (2d 12h 21m)
  const dec3 = new Date(2026, 11, 3, 23, 52, 0).toISOString()
  assert.equal(quotaRelative(dec3, now, 'zh-CN'), '2天后')
  assert.equal(quotaRelative(dec3, now, 'en'), 'in 2 days')
  assert.equal(quotaRelative(at(-48 * 60 * 60_000), now, 'zh-CN'), '2天前')
  assert.equal(quotaRelative(at(-48 * 60 * 60_000), now, 'en'), '2 days ago')

  assert.equal(quotaRelative('not-a-date', now, 'zh-CN'), null)
})

test('quotaResetAt distinguishes short windows (today/tomorrow/cross-day) from week/month windows (with weekday)', async () => {
  const { dictionaries, quotaResetAt } = await helpersPromise
  const tZh = makeTranslator(dictionaries, 'zh')
  const tEn = makeTranslator(dictionaries, 'en')
  const now = new Date(2026, 11, 1, 11, 31, 0).getTime()

  // Short window: same day
  const todayTarget = new Date(2026, 11, 1, 13, 36, 0).toISOString()
  assert.equal(quotaResetAt(todayTarget, 'five_hours', now, 'zh-CN', tZh), '今天 13:36')
  assert.equal(quotaResetAt(todayTarget, 'five_hours', now, 'en', tEn), 'Today 13:36')
  // Also works without explicit t
  assert.equal(quotaResetAt(todayTarget, 'five_hours', now, 'zh-CN'), '今天 13:36')
  assert.equal(quotaResetAt(todayTarget, 'five_hours', now, 'en'), 'Today 13:36')

  // Short window: tomorrow (including midnight 00:05 to verify h23 formatting)
  const tomorrowMidnight = new Date(2026, 11, 2, 0, 5, 0).toISOString()
  assert.equal(quotaResetAt(tomorrowMidnight, 'five_hours', now, 'zh-CN', tZh), '明天 00:05')
  assert.equal(quotaResetAt(tomorrowMidnight, 'five_hours', now, 'en', tEn), 'Tomorrow 00:05')

  // Short window: cross-day (> tomorrow)
  const crossDay = new Date(2026, 11, 3, 23, 52, 0).toISOString()
  assert.equal(quotaResetAt(crossDay, 'five_hours', now, 'zh-CN', tZh), '12月3日 23:52')
  assert.equal(quotaResetAt(crossDay, 'five_hours', now, 'en', tEn), 'Dec 3 23:52')

  // Week / month window: always includes localized weekday (2026-12-03 is Thursday)
  assert.equal(quotaResetAt(crossDay, 'week', now, 'zh-CN', tZh), '12月3日 周四 23:52')
  assert.equal(quotaResetAt(crossDay, 'week', now, 'en', tEn), 'Dec 3 Thu 23:52')
  assert.equal(quotaResetAt(todayTarget, 'week', now, 'zh-CN', tZh), '12月1日 周二 13:36')
  assert.equal(quotaResetAt(crossDay, 'month', now, 'zh-CN', tZh), '12月3日 周四 23:52')

  assert.equal(quotaResetAt('invalid', 'five_hours', now, 'zh-CN', tZh), null)
})

test('quotaResetLine formats upcoming resets and expired branch in zh and en', async () => {
  const { dictionaries, quotaResetLine } = await helpersPromise
  const tZh = makeTranslator(dictionaries, 'zh')
  const tEn = makeTranslator(dictionaries, 'en')
  const now = new Date(2026, 11, 1, 11, 31, 0).getTime()

  // Upcoming 58m short window
  const in58m = new Date(2026, 11, 1, 12, 29, 0).toISOString()
  assert.deepEqual(quotaResetLine(in58m, 'five_hours', now, tZh, 'zh-CN'), {
    text: '下次重置 58分钟后（今天 12:29）',
    expired: false,
    relative: '58分钟后',
    absolute: '今天 12:29',
  })
  assert.deepEqual(quotaResetLine(in58m, 'five_hours', now, tEn, 'en'), {
    text: 'Next reset in 58 minutes (Today 12:29)',
    expired: false,
    relative: 'in 58 minutes',
    absolute: 'Today 12:29',
  })

  // Upcoming weekly window
  const dec3 = new Date(2026, 11, 3, 23, 52, 0).toISOString()
  assert.equal(
    quotaResetLine(dec3, 'week', now, tZh, 'zh-CN').text,
    '下次重置 2天后（12月3日 周四 23:52）',
  )
  assert.equal(
    quotaResetLine(dec3, 'week', now, tEn, 'en').text,
    'Next reset in 2 days (Dec 3 Thu 23:52)',
  )

  // Expired (past and exact boundary)
  const past = new Date(now - 60_000).toISOString()
  assert.deepEqual(quotaResetLine(past, 'five_hours', now, tZh, 'zh-CN'), {
    text: '即将重置（已过期）',
    expired: true,
    relative: null,
    absolute: null,
  })
  assert.deepEqual(quotaResetLine(new Date(now).toISOString(), 'week', now, tEn, 'en'), {
    text: 'Resetting soon (expired)',
    expired: true,
    relative: null,
    absolute: null,
  })
})

test('quotaWindowSortKey, quotaRowsView, and quotaSectionsView group windows (5h -> week -> month -> other) and rank tightest first within each window', async () => {
  const { dictionaries, quotaWindowSortKey, quotaRowsView, quotaSectionsView } = await helpersPromise
  const tZh = makeTranslator(dictionaries, 'zh')
  const now = new Date(2026, 11, 1, 11, 31, 0).getTime()

  assert.equal(quotaWindowSortKey({ window: '5h', name: 'Five Hour Limit' }), 0)
  assert.equal(quotaWindowSortKey({ window: 'week', name: 'Weekly Limit' }), 1)
  assert.equal(quotaWindowSortKey({ window: 'month', name: 'Monthly Limit' }), 2)
  assert.equal(quotaWindowSortKey({ window: 'custom', name: 'Burst' }), 3)

  const snapshot = {
    status: 'ready',
    fetchedAt: new Date(2026, 11, 1, 11, 29, 0).toISOString(),
    groups: [
      {
        name: 'Gemini Models',
        buckets: [
          { name: 'Burst', window: 'burst', remainingFraction: 0.9, resetTime: new Date(2026, 11, 1, 12, 0, 0).toISOString() },
          { name: 'Weekly Limit', window: 'week', remainingFraction: 0.42, resetTime: new Date(2026, 11, 3, 23, 52, 0).toISOString() },
          { name: 'Five Hour Limit', window: '5h', remainingFraction: 1, resetTime: new Date(2026, 11, 1, 16, 31, 0).toISOString() },
        ],
      },
      {
        name: 'Claude Models',
        buckets: [
          { name: 'Monthly Limit', window: 'month', remainingFraction: 0.8, resetTime: new Date(2026, 11, 25, 0, 0, 0).toISOString() },
          { name: 'Weekly Limit', window: 'week', remainingFraction: 0.66, resetTime: new Date(2026, 11, 8, 8, 36, 0).toISOString() },
          { name: 'Five Hour Limit', window: '5h', remainingFraction: 0.33, resetTime: new Date(2026, 11, 1, 13, 36, 0).toISOString() },
        ],
      },
    ],
  }

  const rows = quotaRowsView(snapshot, tZh, now, 'zh-CN')
  assert.deepEqual(
    rows.map(r => `${r.group}|${r.windowKey}|${r.emphasis}|${r.percent}`),
    [
      'Claude Models|five_hours|warn|33',
      'Gemini Models|five_hours|full|100',
      'Gemini Models|week|warn|42',
      'Claude Models|week|normal|66',
      'Claude Models|month|normal|80',
      'Gemini Models|other|normal|90',
    ],
  )
  assert.equal(rows[0].full, false)
  assert.equal(rows[1].full, true)

  const sections = quotaSectionsView(rows, tZh)
  assert.deepEqual(
    sections.map(s => `${s.key}|${s.tier}|${s.title}|${s.tightest}|${s.badge ?? 'none'}|${s.badgeText ?? ''}`),
    [
      'five_hours|short|5 小时窗口|true|tight|偏紧',
      'week|long|周窗口|false|none|',
      'month|long|月窗口|false|none|',
      'other:burst|long|burst窗口|false|none|',
    ],
  )
})

test('quotaPresentation, QuotaSection, QuotaBarRow, and QuotaPanel render grouped hierarchy, muted full rows, and preserve compact/mobile pill text', async () => {
  const { dictionaries, quotaPresentation, quotaUpdatedLine, QuotaBarRow, QuotaSection, QuotaPanel } = await helpersPromise
  const tZh = makeTranslator(dictionaries, 'zh')
  const tEn = makeTranslator(dictionaries, 'en')
  const now = new Date(2026, 11, 1, 11, 31, 0).getTime()

  const snapshot = {
    status: 'ready',
    fetchedAt: new Date(2026, 11, 1, 11, 29, 0).toISOString(),
    groups: [
      {
        name: 'Gemini Models',
        buckets: [
          { name: 'Weekly Limit', window: 'week', remainingFraction: 0.42, resetTime: new Date(2026, 11, 3, 23, 52, 0).toISOString() },
          { name: 'Five Hour Limit', window: '5h', remainingFraction: 1, resetTime: new Date(2026, 11, 1, 16, 31, 0).toISOString() },
        ],
      },
      {
        name: 'Claude and GPT models',
        buckets: [
          { name: 'Weekly Limit', window: 'week', remainingFraction: 0.66, resetTime: new Date(2026, 11, 8, 8, 36, 0).toISOString() },
          { name: 'Five Hour Limit', window: '5h', remainingFraction: 0.33, resetTime: new Date(2026, 11, 1, 13, 36, 0).toISOString() },
        ],
      },
    ],
  }

  const zhView = quotaPresentation(snapshot, tZh, now, 'zh-CN')
  assert.equal(zhView.mobileText, 'Agy·33%')
  assert.equal(zhView.text, 'Agy 额度 5 小时 33% · 周 42%')
  assert.deepEqual(zhView.nextReset, {
    at: new Date(2026, 11, 1, 13, 36, 0).toISOString(),
    windowKey: 'five_hours',
    windowLabel: '5 小时窗口',
    absolute: '今天 13:36',
    relative: '2小时后',
  })
  assert.equal(zhView.updatedText, '更新于 11:29（2分钟前）')
  assert.deepEqual(zhView.updated, {
    relativeText: '更新于 2分钟前',
    clockText: '11:29',
    fullText: '更新于 11:29（2分钟前）',
    relative: '2分钟前',
  })

  const enView = quotaPresentation(snapshot, tEn, now, 'en')
  assert.equal(enView.mobileText, 'Agy·33%')
  assert.equal(enView.nextReset.windowLabel, '5h window')
  assert.equal(enView.updatedText, 'Updated 11:29 (2 minutes ago)')
  assert.equal(enView.updated.relativeText, 'Updated 2 minutes ago')
  assert.equal(enView.updated.clockText, '11:29')
  assert.equal(enView.sections[0].badgeText, 'Tight')
  assert.equal(enView.sections[1].badgeText, null)

  // Cross-day fetchedAt includes month/day; future skew clamps to now
  const yesterday = new Date(2026, 10, 30, 23, 45, 0).toISOString()
  assert.equal(quotaUpdatedLine(yesterday, now, tZh, 'zh-CN'), '更新于 11月30日 23:45（12小时前）')
  const skewedFuture = new Date(now + 10_000).toISOString()
  assert.equal(quotaUpdatedLine(skewedFuture, now, tZh, 'zh-CN'), '更新于 11:31（现在）')

  // Active warn row (33%) stands out with warn color, thicker bar, and two-part scannable reset line
  const warnRowEl = QuotaBarRow({ row: zhView.rows[0] })
  assert.equal(warnRowEl.props['data-emphasis'], 'warn')
  assert.equal(warnRowEl.children[0].children[0].children[0], 'Claude and GPT models')
  assert.equal(warnRowEl.children[0].children[1].children[0], '33%')
  assert.equal(warnRowEl.children[0].children[1].props.style.color, 'var(--dsw-alias-state-warn-primary)')
  assert.equal(warnRowEl.children[1].props['aria-valuenow'], 33)
  assert.equal(warnRowEl.children[1].props.style.height, '5px')
  assert.equal(warnRowEl.children[2].props['data-reset-muted'], undefined)
  assert.equal(warnRowEl.children[2].children[0].children[1].children[0], '2小时后')
  assert.equal(warnRowEl.children[2].children[1].children[0], '今天 13:36')

  // Full row (100%) recedes visually without altering the exact 100% reading
  const fullRowEl = QuotaBarRow({ row: zhView.rows[1] })
  assert.equal(fullRowEl.props['data-emphasis'], 'full')
  assert.equal(fullRowEl.children[0].children[0].children[0], 'Gemini Models')
  assert.equal(fullRowEl.children[0].children[0].props.style.color, 'var(--dsw-alias-label-secondary)')
  assert.equal(fullRowEl.children[0].children[1].children[0], '100%')
  assert.equal(fullRowEl.children[0].children[1].props.style.color, 'var(--dsw-alias-label-tertiary)')
  assert.equal(fullRowEl.children[1].props['aria-valuenow'], 100)
  assert.equal(fullRowEl.children[1].props.style.height, '3px')
  assert.equal(fullRowEl.children[1].children[0].props.style.opacity, 0.35)
  assert.equal(fullRowEl.children[2].props['data-reset-muted'], 'true')
  assert.equal(fullRowEl.children[2].children[0].props.style.color, 'var(--dsw-alias-label-tertiary)')
  assert.equal(fullRowEl.children[2].children[0].children[1].children[0], '5小时后')
  assert.equal(fullRowEl.children[2].children[1].children[0], '今天 16:31')

  // Short-window section uses inset card framing; weekly section stays open and visually distinct
  const shortSectionEl = QuotaSection({ section: zhView.sections[0] })
  assert.equal(shortSectionEl.props['data-window'], 'five_hours')
  assert.equal(shortSectionEl.props['data-window-tier'], 'short')
  assert.equal(shortSectionEl.props['data-tightest'], 'true')
  assert.ok(shortSectionEl.props.style.background.includes('--dsw-alias-bg-layer-1'))
  assert.equal(shortSectionEl.children[0].children[1].props['data-section-badge'], 'tight')
  assert.equal(shortSectionEl.children[0].children[1].children[0], '偏紧')

  const weekSectionEl = QuotaSection({ section: zhView.sections[1] })
  assert.equal(weekSectionEl.props['data-window'], 'week')
  assert.equal(weekSectionEl.props['data-window-tier'], 'long')
  assert.equal(weekSectionEl.props['data-tightest'], undefined)
  assert.equal(weekSectionEl.props.style.background, undefined)
  assert.equal(weekSectionEl.children[0].children[1], null)

  // QuotaPanel wraps header, scrollable section body, and footer
  const pos = { left: 16, top: 400, width: 304, transform: 'translateY(-100%)', maxHeight: 360 }
  const panelEl = QuotaPanel({ view: zhView, t: tZh, panelRef: { current: null }, pos })
  assert.equal(panelEl.props.role, 'dialog')
  assert.equal(panelEl.props.style.width, '304px')
  assert.equal(panelEl.props.style.overflow, 'hidden')
  assert.equal(panelEl.children[1].props.style.overflowY, 'auto')
  assert.equal(panelEl.children[1].children.length, 2)
  assert.equal(panelEl.children[2].props['data-quota-footer'], 'true')
  assert.equal(panelEl.children[2].children[0].children[0], '更新于 2分钟前')
  assert.equal(panelEl.children[2].children[1].children[0], '11:29')
})

test('edge cases: global window restored, all-expired nextReset is null, 99.6% is not muted, missing resetTime omitted, and empty/stale states render cleanly', async () => {
  const { dictionaries, quotaPresentation, QuotaBarRow, QuotaPanel, QuotaEmptyState } = await helpersPromise
  const tZh = makeTranslator(dictionaries, 'zh')
  const tEn = makeTranslator(dictionaries, 'en')
  const now = new Date(2026, 11, 1, 11, 31, 0).getTime()

  // Global window must be cleaned up after loading src/client.js.
  assert.equal(Object.prototype.hasOwnProperty.call(globalThis, 'window'), false)

  const snapshot = {
    status: 'stale',
    fetchedAt: new Date(now - 60_000).toISOString(),
    groups: [
      {
        name: 'Gemini Models',
        buckets: [
          { name: 'Five Hour Limit', window: '5h', remainingFraction: 0.996, resetTime: new Date(now - 5_000).toISOString() },
          { name: 'Weekly Limit', window: 'week', remainingFraction: 0.15, resetTime: null },
        ],
      },
    ],
  }

  const view = quotaPresentation(snapshot, tZh, now, 'zh-CN')
  assert.equal(view.nextReset, null)
  assert.equal(view.status, 'stale')
  assert.equal(view.rows[0].percent, 100)
  assert.equal(view.rows[0].full, false)
  assert.equal(view.rows[0].emphasis, 'normal')
  assert.equal(view.rows[0].resetExpired, true)
  assert.equal(view.rows[0].reset, '即将重置（已过期）')
  assert.equal(view.rows[0].resetPrimary, '即将重置')
  assert.equal(view.rows[0].resetSecondary, '已过期')
  const nearFullEl = QuotaBarRow({ row: view.rows[0] })
  assert.equal(nearFullEl.props['data-emphasis'], 'normal')
  assert.equal(nearFullEl.children[2].props['data-reset-muted'], undefined)
  assert.equal(nearFullEl.children[2].props['data-reset-expired'], 'true')
  assert.equal(nearFullEl.children[2].children[0].props.style.color, 'var(--dsw-alias-state-warn-primary)')

  // Critical weekly bucket triggers Low badge on weekly section even when 5h is full
  assert.equal(view.sections[0].badge, null)
  assert.equal(view.sections[1].badge, 'low')
  assert.equal(view.sections[1].badgeText, '告急')
  assert.equal(view.rows[1].emphasis, 'critical')
  assert.equal(view.rows[1].reset, null)
  const noResetEl = QuotaBarRow({ row: view.rows[1] })
  assert.equal(noResetEl.children[2], null)

  // Stale badge appears in header
  const pos = { left: 16, top: 400, width: 304, transform: 'translateY(-100%)', maxHeight: 360 }
  const stalePanel = QuotaPanel({ view, t: tZh, panelRef: { current: null }, pos })
  assert.equal(stalePanel.children[0].children[1].props['data-quota-stale'], 'true')
  assert.equal(stalePanel.children[0].children[1].children[0], '缓存数据')

  // Empty states: loading, auth, unavailable
  const loadingView = quotaPresentation(undefined, tZh, now, 'zh-CN')
  assert.equal(loadingView.emptyState, 'loading')
  const loadingEmpty = QuotaEmptyState({ view: loadingView, t: tZh })
  assert.equal(loadingEmpty.props['data-empty-state'], 'loading')
  assert.equal(loadingEmpty.children[0].children[0], '正在读取 Agy 额度…')
  assert.equal(loadingEmpty.children[1], null)

  const authView = quotaPresentation({ status: 'unavailable', reason: 'auth' }, tEn, now, 'en')
  assert.equal(authView.emptyState, 'auth')
  const authEmpty = QuotaEmptyState({ view: authView, t: tEn })
  assert.equal(authEmpty.props['data-empty-state'], 'auth')
  assert.equal(authEmpty.children[0].children[0], 'Sign in to agy in a terminal')
  assert.equal(authEmpty.children[1].children[0], 'Run agy login in a terminal, then refresh.')

  const unavailView = quotaPresentation({ status: 'unavailable' }, tZh, now, 'zh-CN')
  assert.equal(unavailView.emptyState, 'unavailable')
  const unavailEmpty = QuotaEmptyState({ view: unavailView, t: tZh })
  assert.equal(unavailEmpty.props['data-empty-state'], 'unavailable')
  assert.equal(unavailEmpty.children[0].children[0], 'Agy 额度暂不可用')
  assert.equal(unavailEmpty.children[1].children[0], '请检查 Agy CLI 是否已安装并登录。')
})
