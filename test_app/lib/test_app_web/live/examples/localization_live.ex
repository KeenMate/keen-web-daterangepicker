defmodule TestAppWeb.Examples.LocalizationLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components
  import TestAppWeb.Examples.SharedComponents

  alias Keenmate.WebDaterangepicker

  # Mirrors upstream `examples-localization.html` (same card order, same copy, same demo
  # pickers). The only structural divergence is the "Setting names at runtime" card: the
  # upstream page sets `el.monthNames = [...]` in a <script>; the wrapper equivalent is a
  # server-driven `push_update/3`, so that card is marked as a keen-specific idiom.

  # [0] = Sunday … [6] = Saturday (Date.getDay()); week_start_day only rotates the display.
  @czech_weekdays ~w(Ne Po Út St Čt Pá So)
  # [0] = January … [11] = December (Date.getMonth()).
  @czech_months ~w(Leden Únor Březen Duben Květen Červen Červenec Srpen Září Říjen Listopad Prosinec)
  @polish_months ~w(Styczeń Luty Marzec Kwiecień Maj Czerwiec Lipiec Sierpień Wrzesień Październik Listopad Grudzień)
  @polish_weekdays ~w(Nd Pn Wt Śr Cz Pt So)

  def mount(_params, _session, socket) do
    {:ok, assign(socket, page_title: "Localization — keen_web_daterangepicker")}
  end

  # Runtime name override — the wrapper's server-driven answer to `el.monthNames = [...]`.
  # month_names / weekday_names are sent as camelCase properties the element accepts live.
  def handle_event("polish", _params, socket) do
    {:noreply,
     WebDaterangepicker.push_update(socket, "js-names",
       month_names: @polish_months,
       weekday_names: @polish_weekdays
     )}
  end

  def handle_event("reset_names", _params, socket) do
    {:noreply,
     WebDaterangepicker.push_update(socket, "js-names", month_names: nil, weekday_names: nil)}
  end

  # Prefix each Czech weekday abbreviation with its 1-based VISIBLE column position for a
  # given start day. `weekday_names` is authored Sunday-first ([0]=Sun) and the component
  # rotates only the DISPLAY — so to make column 1 read "1 …" we work out where each
  # Sunday-indexed day lands after rotation, number it there, and store the label back at its
  # Sunday index (where the component still expects it). Composite label = "#{n} #{abbr}".
  defp numbered_weekdays(week_start_day) do
    Enum.map(0..6, fn sunday_index ->
      column = rem(sunday_index - week_start_day + 7, 7) + 1
      "#{column} #{Enum.at(@czech_weekdays, sunday_index)}"
    end)
  end

  def render(assigns) do
    assigns =
      assign(assigns,
        czech_weekdays: @czech_weekdays,
        czech_months: @czech_months,
        wd_sunday: numbered_weekdays(0),
        wd_monday: numbered_weekdays(1),
        wd_wednesday: numbered_weekdays(3)
      )

    ~H"""
    <style>
      .grid-wide { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem; margin: 1rem 0; }
      .index-table { width: 100%; border-collapse: collapse; margin: 1rem 0; font-size: 0.875rem; }
      .index-table th, .index-table td { border: 1px solid #e5e7eb; padding: 0.4rem 0.6rem; text-align: center; }
      .index-table th { background: #f3f4f6; }
      .index-table td:first-child, .index-table th:first-child { text-align: left; font-weight: 600; background: #f9fafb; }
    </style>

    <.example_page
      icon="🌍"
      title="Localization & Custom Names"
      subtitle="Built-in locales, week-start-day, and full control over month & weekday labels"
    >
      <.note title="Two override surfaces">
        <code>month_names</code> and <code>weekday_names</code> render as the native pipe-delimited
        <code>month-names</code> / <code>weekday-names</code> <strong>HTML attributes</strong> (no
        <code>hook</code> needed). At runtime the same overrides go through
        <code>push_update(socket, id, month_names: [...])</code>, which sets the
        <code>monthNames</code> / <code>weekdayNames</code> <strong>JS properties</strong>. When
        both are set, the property wins.
      </.note>

      <.note variant="warning" title="Indexing is fixed to the JS date number, not the visible order">
        <code>month_names</code> is <code>[0]</code>=January … <code>[11]</code>=December (matches
        <code>Date.getMonth()</code>), and <code>weekday_names</code> is
        <strong>always authored Sunday-first</strong>: <code>[0]</code>=Sunday …
        <code>[6]</code>=Saturday (matches <code>Date.getDay()</code>). <code>week_start_day</code>
        only <em>rotates the display</em> — you never re-order the list.
      </.note>

      <.card title="Built-in Locales">
        <p>
          The <code>locale</code> attribute selects bundled UI strings and drives
          <code>Intl</code>-based month/weekday names. Built-ins: <code>en</code>, <code>de</code>,
          <code>fr</code>, <code>es</code> (<code>auto</code> detects from the browser).
        </p>
        <div class="grid-wide">
          <.form_group>
            <label>English (locale="en")</label>
            <.web_daterangepicker selection_mode="single" initial_date="2026-06-15" locale="en" positioning_mode="inline" />
          </.form_group>
          <.form_group>
            <label>German (locale="de")</label>
            <.web_daterangepicker selection_mode="single" initial_date="2026-06-15" locale="de" positioning_mode="inline" />
          </.form_group>
          <.form_group>
            <label>French (locale="fr")</label>
            <.web_daterangepicker selection_mode="single" initial_date="2026-06-15" locale="fr" positioning_mode="inline" />
          </.form_group>
          <.form_group>
            <label>Spanish (locale="es")</label>
            <.web_daterangepicker selection_mode="single" initial_date="2026-06-15" locale="es" positioning_mode="inline" />
          </.form_group>
        </div>
        <.code_block lang="heex">{cb(:locale)}</.code_block>
      </.card>

      <.card title="Week Start Day">
        <p>
          <code>week_start_day</code> takes <code>"auto"</code> (locale-based) or <code>"0"</code>–<code>"6"</code>
          (<code>0</code>=Sunday … <code>6</code>=Saturday). It rotates which day column comes first —
          the day cells underneath stay aligned.
        </p>
        <div class="grid-wide">
          <.form_group>
            <label>Sunday first (week_start_day="0")</label>
            <.web_daterangepicker selection_mode="single" initial_date="2026-06-15" week_start_day="0" positioning_mode="inline" />
          </.form_group>
          <.form_group>
            <label>Monday first (week_start_day="1")</label>
            <.web_daterangepicker selection_mode="single" initial_date="2026-06-15" week_start_day="1" positioning_mode="inline" />
          </.form_group>
          <.form_group>
            <label>Wednesday first (week_start_day="3")</label>
            <.web_daterangepicker selection_mode="single" initial_date="2026-06-15" week_start_day="3" positioning_mode="inline" />
          </.form_group>
        </div>
      </.card>

      <.card title="Custom Weekday Names (v2.0)">
        <p>
          <code>weekday_names</code> overrides the header labels with a list of exactly 7 entries,
          <strong>authored Sunday-first</strong>. To make the rotation visible we prefix each Czech
          abbreviation with its <strong>1-based visible column position</strong>, built in Elixir by
          <code>numbered_weekdays/1</code> with an interpolated label (see the code below). Column 1
          always reads <code>"1 …"</code>, but the Czech day underneath changes with the start day —
          proof the component rotates the display while we <strong>never re-order the list</strong>.
        </p>
        <div class="grid-wide">
          <.form_group>
            <label>Czech + Sunday first → 1 Ne 2 Po 3 Út 4 St 5 Čt 6 Pá 7 So</label>
            <.web_daterangepicker selection_mode="single" initial_date="2026-06-15" locale="cs" week_start_day="0" weekday_names={@wd_sunday} positioning_mode="inline" />
          </.form_group>
          <.form_group>
            <label>Czech + Monday first → 1 Po 2 Út 3 St 4 Čt 5 Pá 6 So 7 Ne</label>
            <.web_daterangepicker selection_mode="single" initial_date="2026-06-15" locale="cs" week_start_day="1" weekday_names={@wd_monday} positioning_mode="inline" />
          </.form_group>
          <.form_group>
            <label>Czech + Wednesday first → 1 St 2 Čt 3 Pá 4 So 5 Ne 6 Po 7 Út</label>
            <.web_daterangepicker selection_mode="single" initial_date="2026-06-15" locale="cs" week_start_day="3" weekday_names={@wd_wednesday} positioning_mode="inline" />
          </.form_group>
        </div>
        <.code_block lang="heex">{cb(:weekday)}</.code_block>
        <table class="index-table">
          <thead>
            <tr>
              <th>List position</th><th>[0]</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4]</th><th>[5]</th><th>[6]</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Day of week</td><td>Sun</td><td>Mon</td><td>Tue</td><td>Wed</td><td>Thu</td><td>Fri</td><td>Sat</td>
            </tr>
            <tr>
              <td>Czech label</td><td>Ne</td><td>Po</td><td>Út</td><td>St</td><td>Čt</td><td>Pá</td><td>So</td>
            </tr>
          </tbody>
        </table>
      </.card>

      <.card title="Custom Month Names (v2.0)">
        <p>
          <code>month_names</code> overrides month labels with a list of exactly 12 entries, in
          calendar order (<code>[0]</code>=January … <code>[11]</code>=December). No rotation — the
          list is always January → December.
        </p>
        <div class="grid-wide">
          <.form_group>
            <label>Czech month names</label>
            <.web_daterangepicker selection_mode="single" initial_date="2026-06-15" month_names={@czech_months} positioning_mode="inline" />
            <small>June → "Červen"</small>
          </.form_group>
          <.form_group>
            <label>Numeric month names</label>
            <.web_daterangepicker selection_mode="single" initial_date="2026-06-15" month_names={~w(01 02 03 04 05 06 07 08 09 10 11 12)} positioning_mode="inline" />
            <small>June → "06"</small>
          </.form_group>
        </div>
        <.code_block lang="heex">{cb(:month)}</.code_block>
      </.card>

      <.card title="Full Czech Calendar">
        <p>
          Combine <code>locale</code>, <code>week_start_day</code>, <code>month_names</code>, and
          <code>weekday_names</code> for a fully localized picker. Czech convention starts the week on
          Monday.
        </p>
        <.form_group>
          <label>locale + Monday start + Czech month &amp; weekday names</label>
          <.web_daterangepicker
            selection_mode="range"
            visible_months_count={2}
            initial_date="2026-06-15"
            locale="auto"
            week_start_day="1"
            month_names={@czech_months}
            weekday_names={@czech_weekdays}
            positioning_mode="inline"
          />
        </.form_group>
      </.card>

      <.keen_card title="Setting Names at Runtime (push_update/3)">
        <p>
          The upstream page sets <code>el.monthNames = [...]</code> from a <code>&lt;script&gt;</code>.
          The LiveView equivalent is a server-driven <code>push_update/3</code> — useful when the names
          arrive from a translation bundle or a language switch. It sets the
          <code>monthNames</code> / <code>weekdayNames</code> properties, which win over any attribute.
          (Requires <code>hook={true}</code>.)
        </p>
        <.form_group>
          <label>Configured at runtime via <code>push_update/3</code></label>
          <.web_daterangepicker
            id="js-names"
            hook={true}
            selection_mode="single"
            initial_date="2026-06-15"
            week_start_day="1"
            positioning_mode="inline"
          />
        </.form_group>
        <div style="margin-top: 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
          <button phx-click="polish" style="padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; cursor: pointer; background: #3b82f6; color: white;">
            Set Polish names
          </button>
          <button phx-click="reset_names" style="padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; cursor: pointer; background: #6b7280; color: white;">
            Reset to locale
          </button>
        </div>
        <.code_block lang="elixir">{cb(:polish)}</.code_block>
      </.keen_card>

      <.card title="Validation & Fallback">
        <p>
          A list must have <strong>exactly</strong> 12 (months) or 7 (weekdays) non-empty segments.
          A wrong count or an empty segment is <strong>ignored</strong> — the picker falls back to
          locale names and emits a <code>console.warn</code> naming the attribute. Open your DevTools
          console to see it.
        </p>
        <.form_group>
          <label>Only 3 weekday segments → ignored, locale fallback (check console)</label>
          <.web_daterangepicker selection_mode="single" initial_date="2026-06-15" week_start_day="0" weekday_names={~w(Po Út St)} positioning_mode="inline" />
        </.form_group>
        <.code_block lang="text">{cb(:validation)}</.code_block>
      </.card>

      <.live_component module={TestAppWeb.Examples.ServerEventsPanel} id="srv-localization" selection_mode="single" />
    </.example_page>
    """
  end

  # -- code-block contents (raw text; kept out of the template so their braces don't
  #    collide with HEEx `{...}` interpolation) --------------------------------------
  defp cb(:locale), do: ~S(<.web_daterangepicker locale="de" />)

  defp cb(:weekday),
    do: ~S"""
    @czech_weekdays ~w(Ne Po Út St Čt Pá So)   # authored Sunday-first: [0]=Sun … [6]=Sat

    # Number each day by its 1-based visible column for the given start day, then store the
    # composite label back at its Sunday index (the component rotates the display, not the list).
    defp numbered_weekdays(week_start_day) do
      Enum.map(0..6, fn sunday_index ->
        column = rem(sunday_index - week_start_day + 7, 7) + 1
        "#{column} #{Enum.at(@czech_weekdays, sunday_index)}"
      end)
    end

    # week_start_day="3" → numbered_weekdays(3) = ["5 Ne","6 Po","7 Út","1 St","2 Čt","3 Pá","4 So"]
    # …which the component rotates for display to: 1 St  2 Čt  3 Pá  4 So  5 Ne  6 Po  7 Út
    <.web_daterangepicker week_start_day="3" weekday_names={numbered_weekdays(3)} />
    """

  defp cb(:month),
    do: ~S"""
    <.web_daterangepicker
      month_names={~w(Leden Únor Březen Duben Květen Červen Červenec Srpen Září Říjen Listopad Prosinec)} />
    """

  defp cb(:polish),
    do: ~S"""
    def handle_event("polish", _params, socket) do
      {:noreply,
       WebDaterangepicker.push_update(socket, "js-names",
         # [0]=January … [11]=December
         month_names: ~w(Styczeń Luty Marzec Kwiecień Maj Czerwiec Lipiec Sierpień Wrzesień Październik Listopad Grudzień),
         # [0]=Sunday … [6]=Saturday
         weekday_names: ~w(Nd Pn Wt Śr Cz Pt So))}
    end
    """

  defp cb(:validation),
    do: ~S"""
    // Console output:
    // [web-daterangepicker] "weekday-names" ignored: expected exactly 7
    //   pipe-delimited segments, got 3. Falling back to locale names.
    """
end
