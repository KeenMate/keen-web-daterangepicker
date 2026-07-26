# AGENTS.md

Guidance for AI coding agents working in or with `keen_web_daterangepicker` — the
Phoenix LiveView wrapper for the `@keenmate/web-daterangepicker` custom element.

## Read this first

A flat-text knowledge base for LLMs ships in the **`ai/`** folder
([browse in the repo](https://github.com/keenmate/keen-web-daterangepicker/tree/HEAD/ai),
or read from `deps/keen_web_daterangepicker/ai/` in a consuming app). It is the
fastest way to answer "how do I use this?" — start at `ai/INDEX.txt` (keyword
index, common questions, features-by-category), then open the relevant topic file
or `ai/cookbook.txt`.

| You need… | Read |
|-----------|------|
| Install + asset wiring + first render | `ai/getting-started.txt` |
| The `<.web_daterangepicker>` attributes | `ai/component-reference.txt` (full list: hexdocs `web_daterangepicker/1`) |
| React to date picks in LiveView | `ai/liveview-events.txt` |
| Change value/restrictions from the server | `ai/server-updates.txt` (`push_update/3`) |
| Min/max, disabled dates & weekdays, range handling | `ai/restrictions.txt` |
| Holidays, events, prices — static badges/tooltips | `ai/dates-and-special-dates.txt` |
| Dynamic per-day badges/pricing (callbacks) | `ai/cookbook.txt` recipe 13 (client hook) |
| Use it in a form | `ai/forms.txt` |
| Colors / dark mode / sizing | `ai/theming.txt` and `guides/theming.md` |
| Use without LiveView (dead view / SSR) | `ai/dead-views-and-ssr.txt` |
| Copy-paste recipes | `ai/cookbook.txt` |

## Core facts (don't get these wrong)

- The component is `<.web_daterangepicker>` from
  `Keenmate.WebDaterangepicker.Components` (`import` it). No process/GenServer
  state; the same call works in a dead view and a LiveView.
- snake_case HEEx attrs → kebab-case element attrs (`selection_mode` →
  `selection-mode`). Booleans render explicit `"true"`/`"false"` (several upstream
  booleans default to `true`, so you need a real opt-out). A `nil` attr is omitted
  (upstream default applies).
- **Dates are strings, not timestamps.** This is a *calendar-date* picker. The
  `value` the hook forwards is the upstream `formattedValue` — a `"YYYY-MM-DD"`
  string (or a range string like `"2026-04-30 - 2026-05-04"`). Never call
  `toISOString()`; it shifts a day for non-UTC users.
- LiveView events are **opt-in** via `hook={true}` (resolves to
  `"KeenWebDaterangepickerHook"`). Events: `"web_daterangepicker:change"` / `":select"`
  carry `%{"id", "value"}` (a date/range string); `":custom_action"` carries
  `%{"id", "data"}` (the clicked action button's `data-*` map — upstream v2.0.0 shape).
- The picker's message / summary / loader blocks can be driven from the server with
  `show_message/4`, `show_summary/3`, `show_loader/3` (and `hide_*` / `toggle_*`), over
  the `hook={true}` channel. See `ai/server-updates.txt`.
- The element renders `phx-update="ignore"`, so re-rendering will **not** push new
  values/restrictions. Use
  `Keenmate.WebDaterangepicker.push_update(socket, id, value:/min_date:/…)`.
- `custom_strings` and `special_dates` are **property-only** upstream — the wrapper
  ships them as JSON `data-*` and the hook applies them on mount, so they **require
  `hook={true}`**. (`month_names` / `weekday_names` are native pipe-delimited
  attributes since upstream rc03 — no hook needed.) `locale` and `placeholder` are
  attribute-only (no property setter); `push_update` falls back to `setAttribute`
  for those.
- **Callbacks are not wrapped.** Upstream's per-day / per-header JS callbacks
  (`getDateMetadataCallback`, `renderDayCallback`, `badgeTooltipCallback`,
  `beforeDateSelectCallback`, `customStylesCallback`, …) are *functions* — they can't
  be HEEx attrs or `push_update`d across the `phx-update="ignore"` boundary. The
  wrapper exposes **none**. Set them in your own client-side `phx-hook` (each takes one
  v2.0.0 context object, e.g. `({ date })`) — on LiveView 1.1+ you can colocate that hook
  JS in the `.ex`. Static day decoration → `special_dates`; dynamic per-day badges/pricing
  → `ai/cookbook.txt` recipe 13 (plain + colocated variants).

## Repo conventions

- Elixir/Phoenix follows the **Bliss Framework** house style (see the KeenMate
  Bliss guidelines). Match the surrounding code.
- **Documentation is a first-class deliverable** — when you change public surface
  (a component attr, a helper, an event), update the docs in the same change:
  the `@doc`/hexdocs, `README.md`, the relevant `ai/` file, and `guides/` if
  theming/behavior is affected. Keep `ai/cookbook.txt` recipes runnable.
- Releases go through the `/publish` flow / `make publish-rc`. `mix hex.publish`
  ships package **and** docs together.
- The demo/examples app is `test_app/` (served at `/examples/*`), a 1:1 mirror of
  the upstream `web-daterangepicker/examples-*.html` pages, deployed to
  keen-web-daterangepicker.keenmate.dev.
