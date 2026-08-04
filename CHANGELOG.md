# Changelog

## [2.0.0-rc.1] - 2026-08-04

_Majors to **2.0** to track the upstream component's 2.x line. Bundles upstream `@keenmate/web-daterangepicker` `2.0.0-rc06`, spanning two upstream releases: the rc05 "core adoption" (the element rebuilt on [`@keenmate/web-components-core`](https://github.com/keenmate/web-components-core) / `BlissElement`) and the rc06 native form model. The **form integration changed** — the picker is now a first-class form control, so the wrapper's own hidden input is gone and forms no longer need a hook. This breaking change is what warrants the major bump; see "Changed" below before upgrading._

### Changed — forms are now native (behavior change)

- **`<web-daterangepicker>` submits its own value — the wrapper's hidden `<input>` is removed, and form integration no longer needs `hook={true}`.** The picker is now a form-associated custom element (upstream rc06): the wrapper renders `name` **on the element**, which then renders its own light-DOM hidden `<input>` inside the enclosing `<form>` and keeps it in sync with every pick — uniformly across `inline` / `floating` / `modal`, so a plain `<.web_daterangepicker field={@form[:stay]} />` participates in `phx-change` / `phx-submit` and `form.reset()` with **no hook**. (Previously the wrapper rendered a separate hidden input that only updated when `hook={true}` mirrored each pick into it, and an inline picker submitted nothing.) The hook is now only for server-side `handle_event/3`, `push_update/3` / `push_call/3`, and the property-only `custom_strings` / `special_dates`.
- **The submitted value is now stable ISO-8601, independent of the display masks.** A single date submits as `"2026-06-15"`, a range as `"2026-06-15/2026-06-20"` (a `/` interval — **not** the old `" - "` join), multiple dates joined by `,`. **Servers that parse the submitted form value must expect this ISO shape.** The forwarded LiveView event value (`web_daterangepicker:change`'s `value`) is still the display-formatted `detail.formattedValue`, so it can differ from the submitted value.
- **New `value_format` attribute** (`"iso"` default | `"json"` | `"array"`) chooses the serialization: `json` submits a `JSON.stringify`d selection; `array` submits multiple `name[]` inputs (a range flattens to `start`, `end`). Rendered as the native `value-format` attribute — no hook required.
- **Bundled `@keenmate/web-daterangepicker` upgraded to `2.0.0-rc06`** (from `2.0.0-rc03`). `priv/static/daterangepicker.{js,css,d.ts}` re-cut from the rc06 dist; `Keenmate.WebDaterangepicker.upstream_version/0` now reports `"2.0.0-rc06"`. rc05 rebuilt the element on `@keenmate/web-components-core` (`BlissElement`) — the hand-rolled custom-element plumbing (`ATTRIBUTE_TABLE`, `observedAttributes`, `attributeChangedCallback`, the ~35 property/callback accessors) collapsed into a core `static inputs` + `static events` table, positioning routes through core (`@floating-ui/dom` dropped as a direct dependency), logging runs on core's category loggers. All internal to the JS: the `DateRangePicker` engine, CSS, and the `date-select` / `change` / `custom-action` events + their `detail` are unchanged. The dist bundles core + `@floating-ui/dom` **inline**, so the single-file `import "daterangepicker.js"` stays self-contained (no new npm dependency).

### Added — via the bundled upstream rc06

- **New element escape hatches (optional).** Managed `onDateSelect` / `onChange` / `onCustomAction` handler properties (assigning one behaves like `addEventListener` — the handler receives the `CustomEvent`), an `el.picker` getter exposing the live `DateRangePicker` engine, and `el.form` / `event.target.form` resolution (what drives the native `phx-change` delegation above). The wrapper hook uses `addEventListener` + property assignment, so these are additive — reach for them from your own client-side `phx-hook`.

### Fixed — via the bundled upstream rc05

- **The selection summary is now text-selectable** — day counts, prices, and booking-reference codes written via `show_summary/3` can be copied (the calendar root keeps `user-select: none` so drag-selecting a range never grabs page text).
- **The rolling month/year selector no longer bleeds onto the sticky header** on a panel short enough to scroll.
- **Badge tooltips no longer render off-screen** (a hovered badge's `transform: scale()` made it a fixed-positioning containing block, which the tooltip's offset-parent logic mishandled).
- **Dual-path inputs now resolve property-wins over the attribute on upgrade** — a value seeded as *both* the initial attribute and a property (e.g. `disabled_dates` / `special_dates` rendered declaratively, then pushed via `push_update/3`) now applies the property. Fixed upstream in core's pre-upgrade property-vs-attribute ordering.

## [1.0.0-rc.1] - 2026-07-26

_Initial release candidate — bundles upstream `@keenmate/web-daterangepicker` `2.0.0-rc03`._

### Added

- **`Keenmate.WebDaterangepicker.Components.web_daterangepicker/1`** — a pure Phoenix
  function component wrapping `<web-daterangepicker>`. A typed `attr/3` for every
  documented upstream attribute across the whole surface: core (`selection_mode`,
  `date_format_mask`, `visible_months_count`, `calendar_open_trigger`,
  `positioning_mode`, `calendar_placement`, `placeholder`, `disabled`, `readonly`,
  `locale`, `week_start_day`), month layout / navigation (`month_layout`, `grid_rows`,
  `grid_columns`, `is_unified_navigation_enabled`, `unified_navigation_anchor_index`,
  `is_unified_header_interactive`, `initial_date`, `rolling_year_range`,
  `rolling_month_range`), restrictions (`min_date`, `max_date`, `disabled_weekdays`,
  `disabled_dates`, `disabled_dates_handling`, `should_highlight_disabled_in_range`),
  buttons/summary/closing (`auto_close`, `should_close_on_scroll`,
  `is_today_button_shown`, `is_clear_button_shown`, `is_apply_button_shown`,
  `is_summary_shown`), the time picker (`picker_mode`, `time_format_mask`,
  `display_time_format_mask`, `time_step`, `hour_cycle`, `is_seconds_shown`,
  `is_now_button_shown`, `time_display`), special-date members (`date_member`,
  `badge_text_member`, `badge_class_member`, `day_class_member`, `badge_tooltip_member`,
  `day_tooltip_member`, `is_disabled_member`, `special_dates`), localization
  (`custom_strings`, `month_names`, `weekday_names`), and responsive/sizing (`input_size`,
  `mobile_modal_breakpoint`, `mobile_modal_min_height`, `enable_transitions`,
  `show_debug_info`). Snake_case → kebab-case; enums whitelisted with `values:`; booleans
  rendered as explicit `"true"`/`"false"`; the `nil` default means "omit the attribute" so
  upstream's own default applies. The initial `value` is emitted on the element
  (`value={@value}`, omitted when `nil`), so a standalone `<.web_daterangepicker value="…" />`
  shows its selection. No GenServer, no state — identical in a dead view and a LiveView.
- **`mix keen_web_daterangepicker.install` — a one-command installer for esbuild Phoenix
  apps.** Idempotently imports `daterangepicker.js` + the hook into `assets/js/app.js`,
  registers `KeenWebDaterangepickerHook` on the `LiveSocket` (adds a `hooks:` key to a
  default socket, or merges into an existing object-literal one), and imports
  `daterangepicker.css` into `assets/css/app.css`. Dependency-free (a plain `Mix.Task`).
  Conservative: a non-object-literal `hooks:`, a missing `app.js`, or an unrecognized
  `LiveSocket` shape is left untouched and printed as a manual step. Supports `--dry-run`.
- **`hook={true}` opt-in event forwarding.** `KeenWebDaterangepickerHook` forwards the
  upstream `date-select` / `change` / `custom-action` events to the server as
  `"web_daterangepicker:select"` / `":change"` / `":custom_action"` — payload `{id, value}`
  for select/change and `{id, data}` for custom actions (`data` is the clicked button's
  `data-*` map; the non-serializable `picker` element is dropped, per upstream v2.0.0's
  `{ data, picker }` detail — read `params["data"]["yourKey"]`). `value` is the upstream
  `formattedValue` — a calendar-date string, never an ISO timestamp, so it doesn't shift a
  day across timezones. For `positioning_mode="inline"` (no text input, so `formattedValue`
  is empty) the hook derives the value from the event's typed date fields
  (`date` / `dateRange` / `dateRanges` / `dates`) and formats a local `"YYYY-MM-DD"`.
  `hook={true}` resolves to the bundled hook name; a string names a custom hook.
- **Form integration via a synced hidden input.** Unlike a natively form-associated
  element, `<web-daterangepicker>` renders inside Shadow DOM, so its value isn't visible
  to the enclosing `<form>`. The component renders a hidden `<input>` named after the
  field (`field={@form[:stay]}` / explicit `name`), and the hook mirrors each pick into
  it and dispatches a native `input` event, so `phx-change`/`phx-submit` see the value in
  `params[form_name][field]`. `FormHelpers.assign_from_field/1` fills `id`/`name`/`value`
  from a `Phoenix.HTML.FormField`; explicit assigns win. (Form integration requires
  `hook={true}`.)
- **`Keenmate.WebDaterangepicker.push_update/3` — server→client update channel.** Because
  the element renders `phx-update="ignore"`, LV's DOM patcher won't propagate attribute
  changes. `push_update(socket, "checkout", min_date: v)` sends the
  `"web_daterangepicker:update"` event the hook listens for; snake_case keys become
  camelCase JS property assignments (`value`, `min_date`, `max_date`, `disabled_dates`,
  `special_dates`, `selection_mode`, `disabled`, …). Attribute-only inputs with no property
  setter (e.g. `locale`, `placeholder`, format masks) fall back to `setAttribute` (and
  `removeAttribute` for `nil`), so those update too. Only the keys you pass are sent.
- **Read-only lock helpers** — `Keenmate.WebDaterangepicker.lock/3`, `unlock/3`, `toggle_lock/3`,
  and a declarative `readonly` boolean attr on `web_daterangepicker/1`. These drive upstream's
  scoped read-only lock: freeze user interaction while keeping the value readable (unlike
  `disabled`, which greys the input and — for an **inline** picker, which has no input — does
  nothing). Lock everything with `lock(socket, id)`, or compose the `t:lock_aspect/0` set —
  `:selection`, `:navigation`, `:actions`, `:open` — e.g. `lock(socket, "stay", [:selection,
  :actions])` freezes the range and buttons while leaving `<`/`>` browsing live. The programmatic
  API (`push_update/3`, `clearSelection`, …) keeps working while locked. `readonly` is rendered as
  a presence-based boolean attribute (emitted only when `true`) because upstream reflects it as a
  full lock on any non-null value.
- **Server-driven feedback helpers** — `Keenmate.WebDaterangepicker.show_message/4`,
  `hide_message/2`, `toggle_message/4`, `show_summary/3`, `hide_summary/2`, `refresh_summary/2`,
  `show_loader/3`, `hide_loader/3`, `toggle_loader/3`, plus the low-level `push_call/4`. These
  drive the picker's message / summary / loader blocks from the LiveView process over a
  `"web_daterangepicker:call"` hook channel (invokes an element method by name with args) —
  e.g. `show_loader(socket, "cal", :summary)` then `show_summary(socket, "cal", price_html)`.
  Loader `target` is `:calendar` \| `:message` \| `:summary`.
- **Declarative localization — `custom_strings`, `month_names`, `weekday_names`.**
  `custom_strings` takes a map of the `LocaleStrings` keys (`today`, `clear`, `apply`,
  `preview`, `day`/`days`, `night`/`nights`, `time`, `now`, `am`, `pm`, `hours`, `minutes`,
  `seconds`) — it's a property-only input upstream, so the wrapper ships it as JSON
  `data-custom-strings` and `KeenWebDaterangepickerHook` applies it on mount (**requires
  `hook={true}`**). `month_names` (12-element list, index 0 = January) and `weekday_names`
  (7-element list, **index 0 = Sunday**) render as native pipe-delimited `month-names` /
  `weekday-names` attributes and so need **no hook**. All three can also be driven at runtime
  with `push_update/3` (e.g. a server-side locale switcher).
- **`special_dates` as a first-class attr.** Upstream `specialDates` is a property-only
  input; `AttributeHelpers` ships it as a JSON `data-special-dates` blob and the hook
  assigns `el.specialDates` on mount (so it requires `hook={true}`). List members follow
  the `*_member` attribute names.
- **Bundled assets — no npm install.** `priv/static/daterangepicker.js`,
  `daterangepicker.css`, and `daterangepicker.d.ts` are resynced from the upstream dist
  (**v2.0.0-rc03**), alongside `keen_web_daterangepicker_hook.js`.
  `Keenmate.WebDaterangepicker.upstream_version/0` returns `"2.0.0-rc03"`.
- **Theming guide (`guides/theming.md`)** — documents the two-tier `--drp-*` / `--base-*`
  CSS-variable cascade and the three integration paths (pure-admin, own base layer,
  standalone), plus dark-mode signals, `--drp-rem` sizing, modal width tiers, and the
  unlayered-reset footgun. Added to the hexdocs `extras` under a **Guides** group and to the
  README.
- **`AGENTS.md` + `ai/` knowledge base** — a flat-text, LLM-oriented reference for the wrapper
  (`ai/INDEX.txt`, `getting-started`, `component-reference`, `liveview-events`,
  `server-updates`, `restrictions`, `dates-and-special-dates`, `forms`, `theming`,
  `dead-views-and-ssr`, `installer`, and a 13-recipe `cookbook`). `AGENTS.md` fronts it on
  hexdocs as **Using with AI agents**. Both `ai/` and `AGENTS.md` are shipped in the Hex
  package `files`.
- **Documented the "callbacks are a client-hook concern" boundary.** The wrapper handles
  declarative attrs, static `special_dates`, events, and the imperative `push_update/3` /
  feedback / lock API, but it deliberately does **not** wrap upstream's per-day / per-header JS
  callbacks (`getDateMetadataCallback`, `renderDayCallback`, `beforeDateSelectCallback`,
  `customStylesCallback`, …) — functions can't be HEEx attrs or cross the `phx-update="ignore"`
  boundary. `ai/cookbook.txt` **recipe 13** shows how to attach them from your own client-side
  `phx-hook` for dynamic per-day badges/pricing, including a LiveView 1.1+ **colocated-hook**
  variant that keeps the JS in the `.ex` (the `runtime` form needs no bundler). Cross-referenced
  from `component-reference`, `liveview-events`, `dates-and-special-dates`, `AGENTS.md`, and the
  `special_dates` attr doc; a live demo ships on the examples site (`/examples/colocated-hooks`).
- **`homepage_url` + "Examples site" package link** — point at
  `https://keen-web-daterangepicker.keenmate.dev`, so the running demo gallery is one click
  from the package page and hexdocs sidebar.
