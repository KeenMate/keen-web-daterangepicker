defmodule Keenmate.WebDaterangepicker.Components do
  @moduledoc """
  Phoenix function component wrapping `<web-daterangepicker>`.
  """

  use Phoenix.Component

  alias Keenmate.WebDaterangepicker.{AttributeHelpers, FormHelpers}
  alias Phoenix.HTML.FormField

  @doc """
  Renders a `<web-daterangepicker>` custom element.

  ## Examples

      <.web_daterangepicker id="checkin" selection_mode="range" visible_months_count={2} />

      <.web_daterangepicker field={@form[:stay]} hook={true} selection_mode="range" />

  ## LiveView events

  When `hook={true}` is set (see the README), the underlying `date-select`, `change`, and
  `custom-action` events are forwarded to the server. Listen for them with `handle_event/3`:

      def handle_event("web_daterangepicker:change", %{"id" => id, "value" => value}, socket) do
        ...
      end

  ## Forms — no hook required

  Pass `field={@form[:stay]}` (or `name={...}`) and the picker participates in the form
  **natively — `hook={true}` is not needed for form integration**. Since upstream
  v2.0.0-rc06 `<web-daterangepicker>` is a form-associated custom element: when `:name` is
  set it renders its own hidden `<input>` inside the enclosing `<form>` and keeps it in sync
  with every pick — uniformly across `inline` / `floating` / `modal` modes — so `phx-change`
  and `phx-submit` see the value like any native input, and it clears on `form.reset()`.

  The submitted value is a **stable ISO-8601 string, independent of the display masks**: a
  single date submits as `"2026-06-15"`, a range as `"2026-06-15/2026-06-20"`, multiple dates
  joined by `,`. Use `value_format` to switch to `"json"` (a `JSON.stringify`d selection) or
  `"array"` (multiple `name[]` inputs; a range flattens to `start`, `end`) instead of the
  default `"iso"`.

  To push value, restriction, or metadata changes back from the server, use
  `Keenmate.WebDaterangepicker.push_update/3`.

  ## Attribute defaults

  Every attribute defaults to `nil`, which means "don't emit it" — the underlying
  component's own default then applies. The docs below note the upstream default where
  it's useful to know. See the [upstream usage docs](https://github.com/keenmate/web-daterangepicker/blob/main/docs/usage.md)
  for the full behavior of each option.

  ## A note on dates

  `<web-daterangepicker>` is a **calendar-date** picker — it deals in days, not moments.
  Transmit values as `"YYYY-MM-DD"` strings (the `formattedValue` the hook forwards),
  never as ISO timestamps, or you'll pick up one-day-shift bugs across timezones. See the
  upstream ["Working with dates across timezones"](https://github.com/keenmate/web-daterangepicker/blob/main/docs/usage.md#working-with-dates-across-timezones)
  section.
  """

  # -- Form integration ------------------------------------------------------

  attr :id, :string, default: nil, doc: "DOM id; required when used with a LV hook."
  attr :field, FormField, default: nil, doc: "A `Phoenix.HTML.FormField` to bind to."
  attr :name, :string, default: nil, doc: "Form field name (overridden by `:field` if set)."

  attr :value, :string,
    default: nil,
    doc: "Initial value. A `\"YYYY-MM-DD\"` string, or a range string in range mode."

  attr :value_format, :string,
    default: nil,
    values: [nil, "iso", "json", "array"],
    doc: """
    How the selection is serialized into the form submission value (upstream `value-format`,
    new in v2.0.0-rc06). All formats emit stable ISO-8601 (never the display-masked string):
    `iso` (default) — one field; single date as-is, range as `start/end`, multiple joined by
    `,`. `json` — one field, a `JSON.stringify`d selection. `array` — multiple `name[]`
    fields, one per date (a range flattens to `start`, `end`). Rendered as the native
    `value-format` attribute, so **no `hook` is required**.
    """

  attr :hook, :any,
    default: nil,
    doc: """
    Forwards `date-select`/`change`/`custom-action` events to LiveView (for `handle_event/3`)
    and enables `push_update/3` / `push_call/3` and the property-only `custom_strings` /
    `special_dates` inputs. **Not needed for plain form integration** — since upstream
    v2.0.0-rc06 the element submits its own value natively (see the "Forms" section above).
    Pass `hook={true}` for the bundled `"KeenWebDaterangepickerHook"`, or a string to name a
    custom hook. `false` or `nil` renders no hook. Requires `:id`.
    """

  # -- Core behaviour --------------------------------------------------------

  attr :selection_mode, :string,
    default: nil,
    values: [nil, "single", "range", "multiple"],
    doc: "Single date, a start/end range, or multiple discrete dates. Defaults to `single` upstream."

  attr :date_format_mask, :string,
    default: nil,
    doc:
      ~s(Parsing/formatting mask for values \(`YYYY-MM-DD`, `DD.MM.YYYY`, …\). Defaults to `"YYYY-MM-DD"` upstream.)

  attr :display_format_mask, :string,
    default: nil,
    doc:
      "Localized format hint shown to users (used as the input placeholder when none is set). Validation still uses `date_format_mask`."

  attr :visible_months_count, :integer,
    default: nil,
    doc: "Number of months to display. Defaults to `1` in single mode, `2` in range mode."

  attr :calendar_open_trigger, :string,
    default: nil,
    values: [nil, "focus", "typing", "manual"],
    doc:
      "How the calendar opens: on input `focus` (default), when the user starts `typing`, or `manual` only."

  attr :positioning_mode, :string,
    default: nil,
    values: [nil, "inline", "floating", "modal"],
    doc:
      "Calendar placement: `inline` (embedded), `floating` (popup anchored to input, default), or `modal` (centered overlay)."

  attr :calendar_placement, :string,
    default: nil,
    doc:
      "Floating-UI placement of the popup relative to the input (e.g. `\"bottom-start\"`). Floating mode only."

  attr :placeholder, :string, default: nil, doc: "Input placeholder text."
  attr :disabled, :boolean, default: nil, doc: "Disable the whole picker. Off by default."

  attr :readonly, :boolean,
    default: nil,
    doc: """
    Declarative full read-only lock (upstream `readonly`, new in v2.0.0-rc02). Freezes all
    user interaction while keeping the value readable — unlike `disabled`, which greys the
    input out and, for an inline picker, does nothing. Rendered as a presence-based boolean
    attribute (emitted only when `true`). For a *partial* lock, or to lock/unlock at runtime,
    use `Keenmate.WebDaterangepicker.lock/3` / `unlock/3` from the server instead (requires
    `hook={true}`).
    """

  attr :locale, :string,
    default: nil,
    doc:
      ~s(BCP-47 locale for month/day names and formatting. Defaults to `"auto"` \(detect from the browser\).)

  attr :week_start_day, :string,
    default: nil,
    doc:
      ~s(First day of week: `"auto"` \(from locale, default\) or `"0"`–`"6"` \(0 = Sunday, 1 = Monday, …\).)

  attr :custom_strings, :any,
    default: nil,
    doc: """
    UI string overrides — a map of `LocaleStrings` keys (`today`, `clear`, `apply`,
    `preview`, `day`, `days`, `night`, `nights`, `time`, `now`, `am`, `pm`, `hours`,
    `minutes`, `seconds`). Use it to translate the picker into a language the component
    doesn't ship, or to reword any label. Property-only upstream, so it's shipped as JSON
    and applied by the hook — **requires `hook={true}`**. For runtime language switching,
    push it with `push_update(socket, id, custom_strings: %{...})`.
    """

  attr :month_names, :any,
    default: nil,
    doc: """
    A list of exactly 12 month names, overriding the locale's defaults (index 0 = January,
    matching `Date.getMonth()`). Pass a list (`~w(Leden Únor …)`) or a pre-joined
    `"Leden|Únor|…"` string. Rendered as the native `month-names` attribute (since upstream
    v2.0.0-rc03), so **no `hook` is required**. A list without exactly 12 non-empty entries
    is ignored by upstream (locale names used) with a `console.warn`. Pair with
    `custom_strings` to fully localize into a non-built-in language.
    """

  attr :weekday_names, :any,
    default: nil,
    doc: """
    A list of exactly 7 weekday names, overriding the locale's defaults. **Indexed by
    day-of-week — index 0 = Sunday … 6 = Saturday** (matching `Date.getDay()`); `week_start_day`
    only rotates the *display*, never this mapping. Pass a list (`~w(Ne Po Út St Čt Pá So)`)
    or a pre-joined `"Ne|Po|…"` string. Rendered as the native `weekday-names` attribute
    (since upstream v2.0.0-rc03), so **no `hook` is required**. A list without exactly 7
    non-empty entries is ignored by upstream (locale names used) with a `console.warn`.
    """

  # -- Month layout / navigation --------------------------------------------

  attr :month_layout, :string,
    default: nil,
    values: [nil, "horizontal", "grid"],
    doc: "Arrange multiple months in a `horizontal` row (default) or a `grid`."

  attr :grid_rows, :integer,
    default: nil,
    doc: "Rows in the month grid when `month_layout=\"grid\"`."

  attr :grid_columns, :integer,
    default: nil,
    doc: "Columns in the month grid when `month_layout=\"grid\"`."

  attr :is_unified_navigation_enabled, :boolean,
    default: nil,
    doc: "Use a single shared prev/next navigation for all visible months instead of per-month arrows."

  attr :unified_navigation_anchor_index, :integer,
    default: nil,
    doc: "Which visible month (0-based) the unified navigation anchors on."

  attr :is_unified_header_interactive, :boolean,
    default: nil,
    doc: "Make the unified month/year header clickable (opens month/year pickers)."

  attr :initial_date, :string,
    default: nil,
    doc: "Month to show first when opened with no selection (`\"YYYY-MM-DD\"`)."

  attr :rolling_year_range, :string,
    default: nil,
    doc: "Bound the year picker to a rolling window relative to today (e.g. `\"-100,+0\"` for past-only)."

  attr :rolling_month_range, :string,
    default: nil,
    doc: "Bound month navigation to a rolling window relative to the current month."

  # -- Restrictions ----------------------------------------------------------

  attr :min_date, :string, default: nil, doc: "Minimum selectable date (`\"YYYY-MM-DD\"`)."
  attr :max_date, :string, default: nil, doc: "Maximum selectable date (`\"YYYY-MM-DD\"`)."

  attr :disabled_weekdays, :any,
    default: nil,
    doc:
      ~s(Weekdays to disable. A comma string \(`"0,6"`\) or a list \(`[0, 6]`\); 0 = Sunday. E.g. `[0, 6]` disables weekends.)

  attr :disabled_dates, :any,
    default: nil,
    doc: """
    Individual dates to disable. A comma string or a list of `"YYYY-MM-DD"` strings
    (`["2026-12-25", "2026-01-01"]`). For large or dynamic sets, push them from the
    server with `push_update(socket, id, disabled_dates: [...])` instead.
    """

  attr :disabled_dates_handling, :string,
    default: nil,
    values: [nil, "allow", "prevent", "block", "split", "individual"],
    doc: """
    How range selections interact with disabled dates: `allow` (default; range spans them,
    reports enabled/disabled separately), `prevent` (can't pick a disabled date), `block`
    (range can't cross a disabled date — snaps short), `split` (returns multiple sub-ranges),
    or `individual` (returns a flat list of enabled dates).
    """

  attr :should_highlight_disabled_in_range, :boolean,
    default: nil,
    doc:
      "Highlight disabled dates that fall inside a selected range. On by default; `false` shows only enabled days."

  # -- Buttons / summary / closing ------------------------------------------

  attr :auto_close, :string,
    default: nil,
    values: [nil, "never", "selection", "apply"],
    doc: "When to close the calendar: after a `selection` (default), after `apply` is clicked, or `never`."

  attr :should_close_on_scroll, :boolean,
    default: nil,
    doc: "Close the floating calendar when the page scrolls."

  attr :is_today_button_shown, :boolean,
    default: nil,
    doc: "Show the \"Today\" shortcut button."

  attr :is_clear_button_shown, :boolean,
    default: nil,
    doc: "Show the \"Clear\" button."

  attr :is_apply_button_shown, :boolean,
    default: nil,
    doc: "Show the \"Apply\" button (commits a pending selection; pairs with `auto_close=\"apply\"`)."

  attr :is_summary_shown, :boolean,
    default: nil,
    doc: "Show the range-mode days/nights summary block. On by default; `false` omits it entirely."

  # -- Time picker -----------------------------------------------------------

  attr :picker_mode, :string,
    default: nil,
    values: [nil, "date", "time", "datetime"],
    doc: "Pick a `date` (default), a `time`, or a combined `datetime`."

  attr :time_format_mask, :string,
    default: nil,
    doc: ~s(Parsing/formatting mask for the time part. Defaults to `"HH:mm"` upstream.)

  attr :display_time_format_mask, :string,
    default: nil,
    doc: "Localized display mask for the time part."

  attr :time_step, :integer,
    default: nil,
    doc: "Minute increment for the time picker."

  attr :hour_cycle, :string,
    default: nil,
    values: [nil, "h12", "h24"],
    doc: "12-hour (`h12`) or 24-hour (`h24`) time display."

  attr :is_seconds_shown, :boolean,
    default: nil,
    doc: "Show a seconds field in the time picker."

  attr :is_now_button_shown, :boolean,
    default: nil,
    doc: "Show a \"Now\" shortcut in the time picker."

  attr :time_display, :string,
    default: nil,
    values: [nil, "rolls", "clock", "wheel", "compact"],
    doc: "Time-picker presentation: `rolls`, `clock`, `wheel`, or `compact`."

  # -- Special-date member keys ---------------------------------------------

  attr :date_member, :string,
    default: nil,
    doc: ~s(Field name on `special_dates` objects holding the date. Upstream default `"date"`.)

  attr :badge_text_member, :string,
    default: nil,
    doc: ~s(Field name on `special_dates` objects holding the badge label. Upstream default `"badgeText"`.)

  attr :badge_class_member, :string,
    default: nil,
    doc:
      ~s(Field name on `special_dates` objects holding the badge's extra CSS class. Upstream default `"badgeClass"`.)

  attr :day_class_member, :string,
    default: nil,
    doc:
      ~s(Field name on `special_dates` objects holding the day cell's extra CSS class. Upstream default `"dayClass"`.)

  attr :badge_tooltip_member, :string,
    default: nil,
    doc:
      ~s(Field name on `special_dates` objects holding the badge tooltip text. Upstream default `"badgeTooltip"`.)

  attr :day_tooltip_member, :string,
    default: nil,
    doc:
      ~s(Field name on `special_dates` objects holding the day tooltip text. Upstream default `"dayTooltip"`.)

  attr :is_disabled_member, :string,
    default: nil,
    doc: ~s(Field name on `special_dates` objects holding the disabled flag. Upstream default `"isDisabled"`.)

  attr :special_dates, :any,
    default: nil,
    doc: """
    Decorated dates — holidays, events, prices. A list of maps like
    `%{date: "2026-12-25", badge_text: "🎄", day_tooltip: "Christmas", day_class: "holiday"}`
    (keys follow the `*_member` names above). Shipped as JSON and applied by the hook, so
    it **requires `hook={true}`**. For large or dynamic sets, push them with
    `push_update(socket, id, special_dates: [...])`.

    This is *static* data. For a badge/class/tooltip that's a per-day **function** of the
    date (computed pricing, live availability), use upstream's `getDateMetadataCallback` —
    a JS callback the wrapper does not wrap (functions can't cross to the server). Set it
    in your own client-side `phx-hook`; see `ai/cookbook.txt` recipe 13.
    """

  # -- Responsive / sizing --------------------------------------------------

  attr :input_size, :string,
    default: nil,
    values: [nil, "xs", "sm", "md", "lg", "xl"],
    doc: "Input field size (floating/modal modes). Defaults to `md`."

  attr :mobile_modal_breakpoint, :string,
    default: nil,
    doc: "In floating mode, auto-switch to modal below this viewport width (a CSS length, e.g. `\"640px\"`)."

  attr :mobile_modal_min_height, :string,
    default: nil,
    doc: "Same as the breakpoint but for viewport height; ORs with `mobile_modal_breakpoint`."

  attr :enable_transitions, :boolean,
    default: nil,
    doc: "Enable CSS transitions/animations. Off by default."

  # -- Passthrough ----------------------------------------------------------

  attr :class, :string, default: nil, doc: "CSS class(es) applied to the `<web-daterangepicker>` element."
  attr :style, :string, default: nil, doc: "Inline `style` applied to the `<web-daterangepicker>` element."

  attr :show_debug_info, :boolean,
    default: nil,
    doc: "Toggle upstream's in-calendar debug/stats panel. Off by default."

  attr :rest, :global, doc: "Any extra HTML / phx-* attribute; passed through verbatim."

  slot :inner_block, doc: "Optional inline content (rarely needed — the picker renders its own input)."

  @spec web_daterangepicker(map()) :: Phoenix.LiveView.Rendered.t()
  def web_daterangepicker(assigns) do
    assigns = FormHelpers.assign_from_field(assigns)
    assigns = assign(assigns, :hook, resolve_hook(assigns.hook))
    assigns = assign(assigns, :attributes, AttributeHelpers.to_html_attributes(assigns))

    ~H"""
    <web-daterangepicker
      id={@id}
      name={@name}
      value={@value}
      readonly={@readonly}
      phx-hook={@hook}
      phx-update={@id && "ignore"}
      class={@class}
      style={@style}
      data-ready=""
      {@attributes}
      {@rest}
    >
      {render_slot(@inner_block)}
    </web-daterangepicker>
    """
  end

  # `hook={true}` is sugar for the bundled hook name; a string names a custom hook.
  defp resolve_hook(true), do: "KeenWebDaterangepickerHook"
  defp resolve_hook(hook) when is_binary(hook), do: hook
  defp resolve_hook(_), do: nil
end
