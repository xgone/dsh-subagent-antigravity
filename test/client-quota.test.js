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

test('quotaWindowSortKey and quotaRowsView sort 5h -> week -> month -> other while keeping CLI order within each window', async () => {
  const { dictionaries, quotaWindowSortKey, quotaRowsView } = await helpersPromise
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
          { name: 'Weekly Limit', window: 'week', remainingFraction: 0.66, resetTime: new Date(2026, 11, 3, 23, 52, 0).toISOString() },
          { name: 'Five Hour Limit', window: '5h', remainingFraction: 0.33, resetTime: new Date(2026, 11, 1, 13, 36, 0).toISOString() },
        ],
      },
    ],
  }

  const rows = quotaRowsView(snapshot, tZh, now, 'zh-CN')
  assert.deepEqual(
    rows.map(r => `${r.group}|${r.windowKey}|${r.windowChip}|${r.percent}`),
    [
      'Gemini Models|five_hours|5 小时窗口|100',
      'Claude Models|five_hours|5 小时窗口|33',
      'Gemini Models|week|周窗口|42',
      'Claude Models|week|周窗口|66',
      'Claude Models|month|月窗口|80',
      'Gemini Models|other|burst窗口|90',
    ],
  )
  assert.equal(rows[0].full, true)
  assert.equal(rows[1].full, false)
})

test('quotaPresentation exposes structured nextReset, relative updatedText, and preserves compact/mobile pill text', async () => {
  const { dictionaries, quotaPresentation, quotaUpdatedLine, QuotaBarRow } = await helpersPromise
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
        name: 'Claude Models',
        buckets: [
          { name: 'Weekly Limit', window: 'week', remainingFraction: 0.66, resetTime: new Date(2026, 11, 3, 23, 52, 0).toISOString() },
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
  assert.equal(
    tZh('quotaNextReset', {
      window: zhView.nextReset.windowLabel,
      absolute: zhView.nextReset.absolute,
      relative: zhView.nextReset.relative,
    }),
    '最早重置：5 小时窗口 · 今天 13:36（2小时后）',
  )
  assert.equal(zhView.updatedText, '更新于 11:29（2分钟前）')

  const enView = quotaPresentation(snapshot, tEn, now, 'en')
  assert.equal(enView.mobileText, 'Agy·33%')
  assert.equal(enView.nextReset.windowLabel, '5h window')
  assert.equal(
    tEn('quotaNextReset', {
      window: enView.nextReset.windowLabel,
      absolute: enView.nextReset.absolute,
      relative: enView.nextReset.relative,
    }),
    'Earliest reset: 5h window · Today 13:36 (in 2 hours)',
  )
  assert.equal(enView.updatedText, 'Updated 11:29 (2 minutes ago)')

  // Cross-day fetchedAt includes month/day; future skew clamps to now
  const yesterday = new Date(2026, 10, 30, 23, 45, 0).toISOString()
  assert.equal(quotaUpdatedLine(yesterday, now, tZh, 'zh-CN'), '更新于 11月30日 23:45（12小时前）')
  const skewedFuture = new Date(now + 10_000).toISOString()
  assert.equal(quotaUpdatedLine(skewedFuture, now, tZh, 'zh-CN'), '更新于 11:31（现在）')

  // QuotaBarRow visually softens reset line for remainingFraction === 1 without altering the 100% reading
  const fullRowEl = QuotaBarRow({ row: zhView.rows[0] })
  const headerChildren = fullRowEl.children[0].children
  const titleGroup = headerChildren[0].children
  assert.equal(titleGroup[0].children[0], 'Gemini Models')
  assert.equal(titleGroup[1].props['data-window'], 'five_hours')
  assert.equal(titleGroup[1].children[0], '5 小时窗口')
  assert.equal(headerChildren[1].children[0], '100%')
  assert.equal(fullRowEl.children[1].props['aria-valuenow'], 100)
  assert.equal(fullRowEl.children[2].props['data-reset-muted'], 'true')
  assert.equal(fullRowEl.children[2].props.style.color, 'var(--dsw-alias-label-tertiary)')

  const activeRowEl = QuotaBarRow({ row: zhView.rows[1] })
  assert.equal(activeRowEl.children[2].props['data-reset-muted'], undefined)
  assert.equal(activeRowEl.children[2].props.style.color, 'var(--dsw-alias-label-secondary)')
})

test('edge cases: global window restored, all-expired nextReset is null, 99.6% is not muted, missing resetTime omitted', async () => {
  const { dictionaries, quotaPresentation, QuotaBarRow } = await helpersPromise
  const tZh = makeTranslator(dictionaries, 'zh')
  const now = new Date(2026, 11, 1, 11, 31, 0).getTime()

  // Global window must be cleaned up after loading src/client.js.
  assert.equal(Object.prototype.hasOwnProperty.call(globalThis, 'window'), false)

  const snapshot = {
    status: 'ready',
    fetchedAt: new Date(now - 60_000).toISOString(),
    groups: [
      {
        name: 'Gemini Models',
        buckets: [
          { name: 'Five Hour Limit', window: '5h', remainingFraction: 0.996, resetTime: new Date(now - 5_000).toISOString() },
          { name: 'Weekly Limit', window: 'week', remainingFraction: 0.5, resetTime: null },
        ],
      },
    ],
  }

  const view = quotaPresentation(snapshot, tZh, now, 'zh-CN')
  assert.equal(view.nextReset, null)
  assert.equal(view.rows[0].percent, 100)
  assert.equal(view.rows[0].full, false)
  assert.equal(view.rows[0].resetExpired, true)
  assert.equal(view.rows[0].reset, '即将重置（已过期）')
  const nearFullEl = QuotaBarRow({ row: view.rows[0] })
  assert.equal(nearFullEl.children[2].props['data-reset-muted'], undefined)
  assert.equal(nearFullEl.children[2].props['data-reset-expired'], 'true')
  assert.equal(nearFullEl.children[2].props.style.color, 'var(--dsw-alias-label-secondary)')

  assert.equal(view.rows[1].reset, null)
  const noResetEl = QuotaBarRow({ row: view.rows[1] })
  assert.equal(noResetEl.children[2], null)
})
