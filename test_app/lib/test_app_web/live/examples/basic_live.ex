defmodule TestAppWeb.Examples.BasicLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components
  import TestAppWeb.Examples.SharedComponents

  alias Keenmate.WebDaterangepicker

  # Nightly rate for the server-driven booking demo (matches the client-side async-price demo).
  @nightly_rate 79

  # Mirrors upstream `examples-basic.html`. The per-element JS (dynamic dates,
  # formatSummaryCallback, specialDates, showMessage, output panels) lives in
  # priv/static/assets/demos.js as the `BasicDemo` phx-hook wrapping this page.

  # Server-driven i18n demo (a keen-wrapper extra, not in upstream). Built-in
  # languages set the `locale` attribute; Czech/Polish — which the component
  # doesn't ship — are localized by pushing `custom_strings` + `month_names`.
  @cs_strings %{
    today: "Dnes",
    clear: "Vymazat",
    apply: "Použít",
    preview: "Náhled",
    day: "den",
    days: "dní",
    night: "noc",
    nights: "nocí",
    time: "Čas",
    now: "Nyní",
    am: "dop.",
    pm: "odp.",
    hours: "hodiny",
    minutes: "minuty",
    seconds: "sekundy"
  }

  @pl_strings %{
    today: "Dziś",
    clear: "Wyczyść",
    apply: "Zastosuj",
    preview: "Podgląd",
    day: "dzień",
    days: "dni",
    night: "noc",
    nights: "nocy",
    time: "Czas",
    now: "Teraz",
    am: "AM",
    pm: "PM",
    hours: "godziny",
    minutes: "minuty",
    seconds: "sekundy"
  }

  @locales [
    %{
      code: "en",
      label: "English (built-in locale)",
      locale: "en",
      date: "YYYY-MM-DD",
      display: "yyyy-mm-dd",
      week_start: "auto",
      placeholder: "Select dates",
      custom_strings: nil,
      month_names: nil
    },
    %{
      code: "de",
      label: "German (built-in locale)",
      locale: "de",
      date: "DD.MM.YYYY",
      display: "tt.mm.jjjj",
      week_start: "1",
      placeholder: "Datumsbereich wählen",
      custom_strings: nil,
      month_names: nil
    },
    %{
      code: "fr",
      label: "French (built-in locale)",
      locale: "fr",
      date: "DD/MM/YYYY",
      display: "jj/mm/aaaa",
      week_start: "1",
      placeholder: "Sélectionner les dates",
      custom_strings: nil,
      month_names: nil
    },
    %{
      code: "es",
      label: "Spanish (built-in locale)",
      locale: "es",
      date: "YYYY-MM-DD",
      display: "dd/mm/aaaa",
      week_start: "1",
      placeholder: "Selecciona las fechas",
      custom_strings: nil,
      month_names: nil
    },
    %{
      code: "cs",
      label: "Czech (server custom_strings)",
      locale: "cs",
      date: "DD.MM.YYYY",
      display: "dd.mm.rrrr",
      week_start: "1",
      placeholder: "Vyberte rozsah dat",
      custom_strings: @cs_strings,
      month_names: ~w(leden únor březen duben květen červen červenec srpen září říjen listopad prosinec)
    },
    %{
      code: "pl",
      label: "Polish (server custom_strings)",
      locale: "pl",
      date: "DD.MM.YYYY",
      display: "dd.mm.rrrr",
      week_start: "1",
      placeholder: "Wybierz zakres dat",
      custom_strings: @pl_strings,
      month_names:
        ~w(styczeń luty marzec kwiecień maj czerwiec lipiec sierpień wrzesień październik listopad grudzień)
    }
  ]

  @api_code """
  const picker = document.querySelector('web-daterangepicker');

  // Methods
  picker.show();        // Show calendar
  picker.hide();        // Hide calendar
  picker.toggle();      // Toggle calendar
  picker.clearSelection();       // Clear selection
  picker.getInputValue();    // Get current value
  picker.setInputValue('2025-11-15'); // Set value

  // Properties
  picker.selectionMode = 'range';
  picker.dateFormatMask = 'DD.MM.YYYY';
  picker.value = '2025-11-15';

  // Events
  picker.addEventListener('date-select', (e) => {
    console.log('Selected:', e.detail);
  });
  """

  @usage_code """
  <!-- HTML -->
  <web-daterangepicker
    selection-mode="range"
    date-format-mask="YYYY-MM-DD"
    visible-months-count="2"
    placeholder="Select dates"
  ></web-daterangepicker>

  <script type="module">
    import '@keenmate/web-daterangepicker';

    const picker = document.querySelector('web-daterangepicker');
    picker.addEventListener('date-select', (e) => {
      console.log('Date selected:', e.detail.formattedValue);
    });
  </script>
  """

  def mount(_params, _session, socket) do
    # Demo values are computed on the server and anchored to today, so each `<.tip>` can
    # show the exact values the pickers use — and the pickers are wrapper-driven, not JS.
    today = Date.utc_today()
    iso = &Date.to_iso8601/1
    year = today.year

    disabled = Enum.map([-3, 2, 7, 14], &(today |> Date.add(&1) |> iso.()))

    # Server-held "already booked" dates for the availability demo (anchored to today).
    # They're shipped as special_dates so the calendar HINTS them (🔒 + strike-through), but
    # they're NOT disabled on the client — the server is the authority and rejects overlaps.
    booked_iso = Enum.map([4, 5, 12], &(today |> Date.add(&1) |> iso.()))

    fb_special =
      Enum.map(booked_iso, fn d ->
        %{date: d, badgeText: "🔒", badgeClass: "booked", dayClass: "booked", badgeTooltip: "Already booked"}
      end)

    {:ok,
     socket
     |> assign(:page_title, "Basic Examples — keen_web_daterangepicker")
     |> assign(:api_code, @api_code)
     |> assign(:usage_code, @usage_code)
     |> assign(:locales, @locales)
     |> assign(:locale, "en")
     |> assign(:current, hd(@locales))
     # Pre-filled Values
     |> assign(:prefill_single, iso.(today))
     |> assign(:prefill_range, "#{iso.(today)} to #{iso.(Date.add(today, 14))}")
     # Date Restrictions
     |> assign(:month_min, today |> Date.beginning_of_month() |> iso.())
     |> assign(:month_max, today |> Date.end_of_month() |> iso.())
     |> assign(:disabled_dates, disabled)
     |> assign(:disabled_snippet, "disabled_dates={" <> inspect(disabled) <> "}")
     # Rolling Selector Constraints (current year)
     |> assign(:year, year)
     |> assign(:year_min, "#{year}-01-01")
     |> assign(:year_max, "#{year}-12-31")
     |> assign(:q4_min, "#{year}-10-01")
     |> assign(:q4_max, "#{year}-12-31")
     # Server-driven feedback (booking desk) demo
     |> assign(:fb_booked, MapSet.new(booked_iso))
     |> assign(:fb_special, fb_special)
     |> assign(:fb_selection, nil)
     |> assign(:fb_locked, false)}
  end

  def handle_event("set_locale", %{"locale" => code}, socket) do
    cfg = Enum.find(@locales, hd(@locales), &(&1.code == code))

    {:noreply,
     socket
     |> assign(locale: code, current: cfg)
     |> WebDaterangepicker.push_update("i18n-demo",
       locale: cfg.locale,
       date_format_mask: cfg.date,
       display_format_mask: cfg.display,
       week_start_day: cfg.week_start,
       placeholder: cfg.placeholder,
       custom_strings: cfg.custom_strings,
       month_names: cfg.month_names
     )}
  end

  # Server-driven feedback (booking desk) demo — the LiveView drives the picker's v2.0.0
  # message/summary/loader blocks purely from the server. The picker forwards each pick over
  # the hook, so the server always knows the current range and validates it server-side.
  def handle_event("web_daterangepicker:" <> kind, %{"id" => "server-feedback", "value" => value}, socket)
      when kind in ["change", "select"] do
    # `select` and `change` both fire for one pick; act once, on the actual value change.
    if value == socket.assigns.fb_selection do
      {:noreply, socket}
    else
      {:noreply, socket |> assign(:fb_selection, value) |> validate_selection(value)}
    end
  end

  # The i18n-demo picker (and any other hooked pickers) forward here too; ignore them (the
  # floating ServerEventsPanel already reports every picker's events).
  def handle_event("web_daterangepicker:" <> _, _payload, socket), do: {:noreply, socket}

  def handle_event("fb_check", _params, socket) do
    case parse_range(socket.assigns.fb_selection) do
      {:ok, start_d, end_d} ->
        # Simulate a server-side availability lookup, then answer via the message block.
        Process.send_after(self(), {:fb_result, start_d, end_d}, 1000)

        {:noreply,
         socket
         |> WebDaterangepicker.show_message("server-feedback", "Checking availability…", type: "info")
         |> WebDaterangepicker.show_loader("server-feedback", :message)}

      :error ->
        {:noreply,
         WebDaterangepicker.show_message(
           socket,
           "server-feedback",
           "Select a check-in and check-out date first.",
           type: "warning",
           auto_hide: 4000
         )}
    end
  end

  def handle_event("fb_clear", _params, socket) do
    {:noreply,
     socket
     |> assign(:fb_locked, false)
     |> assign(:fb_selection, nil)
     # Unlock the picker, wipe its selection, and hide all feedback blocks.
     |> WebDaterangepicker.unlock("server-feedback")
     |> WebDaterangepicker.push_call("server-feedback", "clearSelection")
     |> WebDaterangepicker.hide_loader("server-feedback", :message)
     |> WebDaterangepicker.hide_message("server-feedback")
     |> WebDaterangepicker.hide_summary("server-feedback")}
  end

  def handle_info({:fb_result, start_d, end_d}, socket) do
    socket = WebDaterangepicker.hide_loader(socket, "server-feedback", :message)

    socket =
      case booking_conflict(start_d, end_d, socket.assigns.fb_booked) do
        nil ->
          nights = max(Date.diff(end_d, start_d), 1)
          price = nights * @nightly_rate
          ref = "BK-#{4000 + :rand.uniform(5000)}"

          socket
          # Lock the confirmed range (upstream's rc02 read-only lock). We lock only the
          # :selection aspect, so the dates are frozen but the guest can still browse months.
          |> assign(:fb_locked, true)
          |> WebDaterangepicker.lock("server-feedback", :selection)
          |> WebDaterangepicker.show_message(
            "server-feedback",
            "<strong>✓ Confirmed &amp; locked</strong> — #{nights} #{nights_label(nights)} · €#{price}. Ref ##{ref}",
            type: "success"
          )
          |> WebDaterangepicker.show_summary(
            "server-feedback",
            ~s(<strong style="color:#10b981">✓ €#{price}</strong> <span style="opacity:.7">· #{nights} #{nights_label(nights)} · Ref ##{ref}</span>)
          )

        clash ->
          flag_conflict(socket, clash)
      end

    {:noreply, socket}
  end

  # Live validation the moment a range is completed: if it overlaps a 🔒 booked date, flag it
  # immediately (no "Request booking" needed); if it's clear, drop any stale warning so the
  # user isn't looking at an outdated message. The price/confirmation stay behind the button.
  defp validate_selection(socket, value) do
    case parse_range(value) do
      {:ok, start_d, end_d} ->
        case booking_conflict(start_d, end_d, socket.assigns.fb_booked) do
          nil -> WebDaterangepicker.hide_message(socket, "server-feedback")
          clash -> flag_conflict(socket, clash)
        end

      :error ->
        socket
    end
  end

  defp flag_conflict(socket, clash) do
    socket
    |> WebDaterangepicker.hide_summary("server-feedback")
    |> WebDaterangepicker.show_message(
      "server-feedback",
      "<strong>✗ Unavailable</strong> — #{human_date(clash)} is already booked. Try other dates.",
      type: "error"
    )
  end

  # Parse a "YYYY-MM-DD - YYYY-MM-DD" range string (what the hook forwards for this picker)
  # into two Dates. A single date or empty value isn't a bookable range.
  defp parse_range(value) when is_binary(value) do
    with [s, e] <- String.split(value, " - ", parts: 2),
         {:ok, start_d} <- Date.from_iso8601(String.trim(s)),
         {:ok, end_d} <- Date.from_iso8601(String.trim(e)) do
      {:ok, start_d, end_d}
    else
      _ -> :error
    end
  end

  defp parse_range(_), do: :error

  # First server-booked date the requested range touches, or nil when it's clear.
  defp booking_conflict(start_d, end_d, booked) do
    start_d
    |> Date.range(end_d)
    |> Enum.find(&MapSet.member?(booked, Date.to_iso8601(&1)))
  end

  defp nights_label(1), do: "night"
  defp nights_label(_), do: "nights"

  defp human_date(date), do: "#{Calendar.strftime(date, "%b")} #{date.day}"

  def render(assigns) do
    ~H"""
    <style>
      .code { background: #f3f4f6; border: 1px solid #e5e7eb; border-radius: 0.375rem; padding: 1rem; margin: 1rem 0; font-family: 'Courier New', monospace; font-size: 0.875rem; overflow-x: auto; white-space: pre; }
      .features { list-style-position: inside; color: #374151; }
      .features li { margin-bottom: 0.5rem; }
      .date-input-group { display: flex; gap: 0.5rem; align-items: stretch; }
      .date-input-group web-daterangepicker { flex: 1; }
      .drp__day.booked { background-color: rgba(239, 68, 68, 0.15); text-decoration: line-through; }
    </style>

    <.example_page
      icon="📦"
      title="Basic Examples"
      subtitle="Core features including single/range modes, date formats, localization, and multi-month layouts"
    >
      <div id="basic-demo" phx-hook="BasicDemo">
        <div class="card">
          <h2>Basic Examples</h2>
          <.tip><code>selection_mode="single"</code> or <code>selection_mode="range"</code></.tip>
          <div class="grid">
            <div class="form-group">
              <label>Single Date Picker</label>
              <.web_daterangepicker selection_mode="single" placeholder="YYYY-MM-DD" />
              <small>Click to open calendar or type date directly</small>
            </div>
            <div class="form-group">
              <label>Date Range Picker</label>
              <.web_daterangepicker selection_mode="range" placeholder="Start Date - End Date" />
              <small>Select start and end dates with day/night count</small>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Calendar Trigger Modes</h2>
          <.tip><code>calendar_open_trigger="focus | typing | manual"</code></.tip>
          <p>
            The <code>calendar-open-trigger</code> attribute controls when the calendar opens. Three
            modes are available: <code>focus</code> (opens on focus), <code>typing</code>
            (opens when typing starts), and <code>manual</code> (opens only via button).
          </p>
          <div class="grid">
            <div class="form-group">
              <label>Focus Mode (default)</label>
              <div class="date-input-group">
                <.web_daterangepicker
                  id="picker-focus"
                  selection_mode="single"
                  date_format_mask="YYYY-MM-DD"
                  calendar_open_trigger="focus"
                  placeholder="Click to focus"
                />
                <button class="calendar-btn" data-calendar-button data-toggle-target="picker-focus" title="Toggle calendar">📅</button>
              </div>
              <small>📌 Calendar opens when input receives focus (tab or click)</small>
            </div>

            <div class="form-group">
              <label>Typing Mode</label>
              <div class="date-input-group">
                <.web_daterangepicker
                  id="picker-typing"
                  selection_mode="single"
                  date_format_mask="YYYY-MM-DD"
                  calendar_open_trigger="typing"
                  placeholder="Start typing..."
                />
                <button class="calendar-btn" data-calendar-button data-toggle-target="picker-typing" title="Toggle calendar">📅</button>
              </div>
              <small>⌨️ Calendar opens when you start typing (e.g., "2025")</small>
            </div>

            <div class="form-group">
              <label>Manual Mode</label>
              <div class="date-input-group">
                <.web_daterangepicker
                  id="picker-manual"
                  selection_mode="single"
                  date_format_mask="YYYY-MM-DD"
                  calendar_open_trigger="manual"
                  placeholder="Use button to open"
                />
                <button class="calendar-btn" data-calendar-button data-toggle-target="picker-manual" title="Toggle calendar">📅</button>
              </div>
              <small>🔘 Calendar only opens via button click or .show()/.toggle()</small>
            </div>
          </div>
          <p style="margin-top: 1rem; padding: 0.75rem; background: #eff6ff; border-left: 3px solid #3b82f6; border-radius: 0.25rem; font-size: 0.875rem;">
            <strong>💡 Trigger Modes:</strong><br />
            • <code>focus</code> - Opens on input focus (default behavior)<br />
            • <code>typing</code> - Opens when user starts typing in the input<br />
            • <code>manual</code> - Only opens via button click or programmatic calls (.show()/.toggle())<br />
            <em>Note: Add <code>data-calendar-button</code> to buttons to prevent calendar from closing when clicked.</em>
          </p>
        </div>

        <div class="card">
          <h2>Different Date Formats</h2>
          <.tip><code>date_format_mask="DD.MM.YYYY"</code> (also <code>MM/DD/YYYY</code>, …)</.tip>
          <div class="grid">
            <div class="form-group">
              <label>ISO Format (YYYY-MM-DD)</label>
              <.web_daterangepicker date_format_mask="YYYY-MM-DD" placeholder="YYYY-MM-DD" />
              <small>Try typing: 20250115 → auto-formats to 2025-01-15</small>
            </div>
            <div class="form-group">
              <label>European Format (DD.MM.YYYY)</label>
              <.web_daterangepicker date_format_mask="DD.MM.YYYY" placeholder="DD.MM.YYYY" />
              <small>Try typing: 15012025 → auto-formats to 15.01.2025</small>
            </div>
            <div class="form-group">
              <label>US Format (MM/DD/YYYY)</label>
              <.web_daterangepicker date_format_mask="MM/DD/YYYY" placeholder="MM/DD/YYYY" />
              <small>Try typing: 01152025 → auto-formats to 01/15/2025</small>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Internationalization (i18n)</h2>
          <.tip><code>locale="de"</code> + <code>display_format_mask="tt.mm.jjjj"</code></.tip>
          <p>
            Auto-detect user's locale or explicitly set language with built-in translations for
            English, German, French, and Spanish.
          </p>
          <div class="grid">
            <div class="form-group">
              <label>Auto-detect Locale</label>
              <.web_daterangepicker locale="auto" date_format_mask="YYYY-MM-DD" placeholder="Auto-detected locale" />
              <small>Automatically uses your browser's language</small>
            </div>
            <div class="form-group">
              <label>Spanish (Español)</label>
              <.web_daterangepicker locale="es" date_format_mask="YYYY-MM-DD" display_format_mask="dd/mm/aaaa" placeholder="Selecciona una fecha" />
              <small>Spanish UI with localized format mask (aaaa = año)</small>
            </div>
            <div class="form-group">
              <label>German (Deutsch)</label>
              <.web_daterangepicker locale="de" date_format_mask="DD.MM.YYYY" display_format_mask="tt.mm.jjjj" placeholder="Datum wählen" />
              <small>German UI with localized format mask (jjjj = jahr)</small>
            </div>
            <div class="form-group">
              <label>French (Français)</label>
              <.web_daterangepicker locale="fr" date_format_mask="DD/MM/YYYY" display_format_mask="jj/mm/aaaa" placeholder="Sélectionner une date" />
              <small>French UI with localized format mask (aaaa = année)</small>
            </div>
            <div class="form-group">
              <label>Spanish Range Picker</label>
              <.web_daterangepicker selection_mode="range" locale="es" visible_months_count={2} date_format_mask="YYYY-MM-DD" display_format_mask="dd/mm/aaaa" placeholder="Selecciona fechas" />
              <small>2-month range picker with Spanish localization</small>
            </div>
            <div class="form-group">
              <label>German with Disabled Weekends</label>
              <.web_daterangepicker selection_mode="range" locale="de" visible_months_count={2} disabled_weekdays="0,6" date_format_mask="DD.MM.YYYY" display_format_mask="tt.mm.jjjj" placeholder="Datumsbereich wählen" />
              <small>German with weekends disabled (custom strings require direct PureDatePicker instantiation)</small>
            </div>
          </div>
        </div>

        <.keen_card title="🌍 Server-driven i18n">
          <p>
            The locale is chosen on the <em>server</em>. Built-in languages set the
            <code>locale</code> attribute; languages the component doesn't ship (Czech, Polish)
            are localized by pushing <code>custom_strings</code> + <code>month_names</code>. Every
            switch calls <code>Keenmate.WebDaterangepicker.push_update/3</code> — no page reload,
            no client JS.
          </p>
          <.grid_2>
            <.form_group>
              <label for="i18n-locale">Locale (server-selected)</label>
              <form phx-change="set_locale">
                <select id="i18n-locale" name="locale" class="keen-select">
                  <option :for={cfg <- @locales} value={cfg.code} selected={cfg.code == @locale}>
                    {cfg.label}
                  </option>
                </select>
              </form>
              <small>
                Current: <code>{@locale}</code> — the server pushed it with
                <code>push_update/3</code>. Try Czech or Polish to see
                <code>custom_strings</code>/<code>month_names</code> in action.
              </small>
            </.form_group>
            <.form_group>
              <label>Localized 2-month range picker</label>
              <.web_daterangepicker
                id="i18n-demo"
                hook={true}
                selection_mode="range"
                visible_months_count={2}
                locale={@current.locale}
                date_format_mask={@current.date}
                display_format_mask={@current.display}
                week_start_day={@current.week_start}
                custom_strings={@current.custom_strings}
                month_names={@current.month_names}
                placeholder={@current.placeholder}
              />
              <small>
                Initial render uses the declarative <code>custom_strings</code>/<code>month_names</code>
                attrs (applied by the hook on mount); switching re-pushes them from the server.
              </small>
            </.form_group>
          </.grid_2>
        </.keen_card>

        <.keen_card title="🖥️ Server-driven feedback (booking desk)">
          <p>
            A booking-desk flow driven entirely from the <strong>server</strong> — the wrapper's
            distinct spin on v2.0.0's imperative feedback API (the
            <em>Inline with Async Price</em> demo below does the same loader/summary trick from
            client JS; this one does it from the LiveView, message-first). Pick a range and hit
            <strong>Request booking</strong>: the server shows a “checking…” note with an
            in-<strong>message</strong> spinner (<code>show_message/4</code> +
            <code>show_loader(:message)</code>), then answers with a success or error
            <code>show_message/4</code>. No client JS runs. The 🔒 dates are held as booked
            <em>on the server</em> — the calendar only hints them; the client still lets you
            select across them, and the server is the authority that rejects the overlap.
          </p>
          <.grid_2>
            <.form_group>
              <label>Inline range picker (hook-connected)</label>
              <.web_daterangepicker
                id="server-feedback"
                hook={true}
                selection_mode="range"
                positioning_mode="inline"
                visible_months_count={2}
                special_dates={@fb_special}
              />
            </.form_group>
            <.form_group>
              <label>Drive it from the server</label>
              <div class="btn-row">
                <button type="button" phx-click="fb_check" disabled={@fb_locked}>Request booking</button>
                <button type="button" phx-click="fb_clear">Clear</button>
              </div>
              <small :if={@fb_locked} style="display:block;margin-top:.5rem;color:#b45309;">
                🔒 <strong>Locked</strong> — the confirmed range is frozen via
                <code>lock("server-feedback", :selection)</code> (upstream's rc02 read-only
                lock). Only the selection is locked, so you can still page through months.
                “Clear” calls <code>unlock/2</code> and wipes the selection for a new booking.
              </small>
              <small>
                Server sees your selection as <code>{@fb_selection || "—"}</code> — forwarded by the
                hook on every pick, so the server flags a 🔒 clash <strong>the moment you complete
                an overlapping range</strong> (no button needed). “Request booking” then spins the
                <strong>message</strong> block and confirms an available range with the price
                (€79/night) + a <code>Ref #</code>, then <strong>locks the picker</strong> until you
                “Clear”.
              </small>
            </.form_group>
          </.grid_2>
        </.keen_card>

        <div class="card">
          <h2>Multi-Month Display</h2>
          <.tip><code>{"visible_months_count={3}"}</code></.tip>
          <div class="grid">
            <div class="form-group">
              <label>Range with 3 Months</label>
              <.web_daterangepicker selection_mode="range" visible_months_count={3} placeholder="Select range" />
              <small>Great for selecting dates far apart</small>
            </div>
            <div class="form-group">
              <label>Single Date with 2 Months</label>
              <.web_daterangepicker selection_mode="single" visible_months_count={2} placeholder="YYYY-MM-DD" />
              <small>Each month has independent navigation</small>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Grid Layout (2×3)</h2>
          <.tip><code>month_layout="grid"</code> <code>{"grid_rows={2} grid_columns={3}"}</code></.tip>
          <div class="grid">
            <div class="form-group">
              <label>6 Months in Grid (2 rows × 3 columns)</label>
              <.web_daterangepicker selection_mode="single" visible_months_count={6} month_layout="grid" grid_rows={2} grid_columns={3} placeholder="YYYY-MM-DD" />
              <small>Shows 6 months in a 2×3 grid layout with responsive behavior</small>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Pre-filled Values</h2>
          <.note title="💡 How this is done">
            Both values are set declaratively from the server (computed in <code>mount/3</code>,
            anchored to today): <code>value="{@prefill_single}"</code> and
            <code>value="{@prefill_range}"</code>. In a real app you'd more often bind a form
            field — <code>field={"{@form[:stay]}"}</code> — to fill the value from the server.
          </.note>
          <div class="grid">
            <div class="form-group">
              <label>Single Date with Value</label>
              <.web_daterangepicker id="prefilled-single" value={@prefill_single} placeholder="YYYY-MM-DD" />
            </div>
            <div class="form-group">
              <label>Date Range with Value</label>
              <.web_daterangepicker
                id="prefilled-range"
                selection_mode="range"
                value={@prefill_range}
                placeholder="Start - End"
              />
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Disabled State</h2>
          <.tip><code>{"disabled={true}"}</code> · <code>value="{@prefill_single}"</code></.tip>
          <div class="grid">
            <div class="form-group">
              <label>Disabled Picker</label>
              <.web_daterangepicker
                id="prefilled-disabled"
                disabled={true}
                value={@prefill_single}
                placeholder="YYYY-MM-DD"
              />
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Week Start Day</h2>
          <.tip><code>week_start_day="1"</code> (Mon) · <code>"0"</code> (Sun) · <code>"auto"</code></.tip>
          <div class="grid">
            <div class="form-group">
              <label>Auto-detect from Locale (Default)</label>
              <.web_daterangepicker week_start_day="auto" placeholder="YYYY-MM-DD" />
              <small>Week starts on: <span id="detected-week-start"></span></small>
            </div>
            <div class="form-group">
              <label>Sunday Start (US Style)</label>
              <.web_daterangepicker week_start_day="0" placeholder="YYYY-MM-DD" />
              <small>Week starts on Sunday (0)</small>
            </div>
            <div class="form-group">
              <label>Monday Start (European Style)</label>
              <.web_daterangepicker week_start_day="1" placeholder="YYYY-MM-DD" />
              <small>Week starts on Monday (1)</small>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Date Restrictions</h2>
          <.tip>
            <code>disabled_weekdays="0,6"</code> ·
            <code>min_date="{@month_min}"</code> <code>max_date="{@month_max}"</code> ·
            <code>{@disabled_snippet}</code>
          </.tip>
          <div class="grid">
            <div class="form-group">
              <label>Disable Weekends</label>
              <.web_daterangepicker disabled_weekdays="0,6" placeholder="YYYY-MM-DD" />
              <small>Sunday (0) and Saturday (6) are disabled</small>
            </div>
            <div class="form-group">
              <label>Date Range Limits</label>
              <.web_daterangepicker
                id="range-limits-demo"
                min_date={@month_min}
                max_date={@month_max}
                placeholder="YYYY-MM-DD"
              />
              <small>Only the current month is selectable</small>
            </div>
            <div class="form-group">
              <label>Disable Specific Dates</label>
              <.web_daterangepicker
                id="disabled-dates-demo"
                disabled_dates={@disabled_dates}
                placeholder="YYYY-MM-DD"
              />
              <small>Specific dates (relative to today) are disabled</small>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Rolling Selector Constraints (Year/Month Picker)</h2>
          <.tip>
            <code>rolling_year_range="2024-2026"</code> · <code>rolling_month_range="06-08"</code> ·
            current year (server): <code>rolling_year_range="{@year}"</code>
          </.tip>
          <p>
            Configure which years and months appear in the rolling selector, and automatically
            disable unavailable options based on minDate/maxDate.
          </p>
          <div class="grid">
            <div class="form-group">
              <label>Limited to Current Year Only</label>
              <.web_daterangepicker
                id="year-limit-demo"
                selection_mode="single"
                min_date={@year_min}
                max_date={@year_max}
                placeholder="YYYY-MM-DD"
              />
              <small>Click month/year to open rolling selector - only the current year is enabled (other years disabled)</small>
            </div>
            <div class="form-group">
              <label>Custom Year Range (2024-2026)</label>
              <.web_daterangepicker selection_mode="single" rolling_year_range="2024-2026" placeholder="YYYY-MM-DD" />
              <small>Rolling selector only shows years 2024, 2025, 2026 (instead of ±50 years)</small>
            </div>
            <div class="form-group">
              <label>Summer Months Only (June-August)</label>
              <.web_daterangepicker selection_mode="single" rolling_month_range="06-08" rolling_year_range="2024-2026" placeholder="YYYY-MM-DD" />
              <small>Rolling selector only shows June, July, August in years 2024-2026</small>
            </div>
            <div class="form-group">
              <label>Q4 Business Planning (Oct-Dec, current year)</label>
              <.web_daterangepicker
                id="q4-demo"
                selection_mode="range"
                rolling_month_range="10-12"
                rolling_year_range={to_string(@year)}
                min_date={@q4_min}
                max_date={@q4_max}
                visible_months_count={2}
                placeholder="Select dates"
              />
              <small>Only the current year, only Oct/Nov/Dec visible and enabled</small>
            </div>
            <div class="form-group">
              <label>Year-End Booking (Nov-Dec only)</label>
              <.web_daterangepicker selection_mode="range" rolling_month_range="11-12" rolling_year_range="2024-2025" visible_months_count={2} placeholder="Select dates" />
              <small>Years 2024-2025 available, but only November and December months selectable</small>
            </div>
            <div class="form-group">
              <label>Current Year Only</label>
              <.web_daterangepicker selection_mode="single" rolling_year_range="2025" placeholder="YYYY-MM-DD" />
              <small>Rolling selector locked to 2025 - no other years shown</small>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Range Selection Modes (over disabled dates)</h2>
          <.tip><code>disabled_dates_handling="allow | prevent | block | split | individual"</code></.tip>
          <div class="grid">
            <div class="form-group">
              <label>Allow Mode (default)</label>
              <.web_daterangepicker id="mode-allow" selection_mode="range" visible_months_count={2} disabled_weekdays="0,6" disabled_dates_handling="allow" placeholder="Select range" />
              <small>Allows range over disabled dates. Returns enabled/disabled arrays.</small>
              <div id="mode-allow-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
            <div class="form-group">
              <label>Block Mode</label>
              <.web_daterangepicker id="mode-block" selection_mode="range" visible_months_count={2} disabled_weekdays="0,3,6" disabled_dates_handling="block" show_debug_info={true} placeholder="Select range" />
              <small>Blocks range from crossing disabled dates. Snaps to last enabled date. (Sundays, Wednesdays, Saturdays disabled)</small>
              <div id="mode-block-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
            <div class="form-group">
              <label>Split Mode (no disabled highlighting)</label>
              <.web_daterangepicker id="mode-split" selection_mode="range" visible_months_count={2} disabled_weekdays="0,6" disabled_dates_handling="split" should_highlight_disabled_in_range={false} placeholder="Select range" />
              <small>Returns multiple ranges split by disabled dates. Weekends not highlighted.</small>
              <div id="mode-split-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
            <div class="form-group">
              <label>Individual Mode (no disabled highlighting)</label>
              <.web_daterangepicker id="mode-individual" selection_mode="range" visible_months_count={2} disabled_weekdays="0,6" disabled_dates_handling="individual" should_highlight_disabled_in_range={false} placeholder="Select range" />
              <small>Returns flat array of individual enabled dates. Weekends not highlighted.</small>
              <div id="mode-individual-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Week-Snapping Selection (<code>adjustedRanges</code>)</h2>
          <.tip>JS callback: <code>beforeDateSelectCallback</code> returns <code>action: 'adjust'</code> with <code>adjustedRanges: [...]</code> (v2.0.0 multi-range)</.tip>
          <p style="color:#666; font-size:0.9rem; margin-top:-8px;">
            A <code>beforeDateSelectCallback</code> that rewrites the raw selection into whole
            weeks. For every week the selection touches it counts the selected
            <strong>work days (Mon–Fri)</strong>: if <strong>2 or more</strong> land in that
            week the <strong>entire week (Mon–Sun) is selected</strong>; fewer than 2 drops the
            week. The surviving weeks are returned as <code>adjustedRanges</code> — one range
            per week — so the grid, summary, and <code>onSelect</code> all reflect the snap.
          </p>
          <div class="form-group">
            <label>Select a span across a few weeks</label>
            <.web_daterangepicker id="week-snap" selection_mode="range" visible_months_count={2} week_start_day="1" placeholder="Select range" />
            <small>Select Mon–Tue of a week → snaps to the full week. Select a lone Friday → dropped (0 days).</small>
            <div id="week-snap-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
          </div>
        </div>

        <div class="card">
          <h2>Custom Summary Formatting</h2>
          <.tip>JS callback (no attribute): set <code>el.formatSummaryCallback</code> — see <code>demos.js</code></.tip>
          <p>
            Use the <code>formatSummaryCallback</code> option to completely customize the summary
            display below the calendar.
          </p>
          <div class="grid">
            <div class="form-group">
              <label>Custom Pricing Display</label>
              <.web_daterangepicker id="summary-pricing" selection_mode="range" visible_months_count={2} placeholder="Select dates" />
              <small>Shows calculated price based on nights</small>
            </div>
            <div class="form-group">
              <label>Weekdays Only Counter</label>
              <.web_daterangepicker id="summary-weekdays" selection_mode="range" visible_months_count={2} disabled_weekdays="0,6" disabled_dates_handling="allow" placeholder="Select range" />
              <small>Shows weekdays vs weekends breakdown</small>
            </div>
            <div class="form-group">
              <label>Multiple Ranges Display</label>
              <.web_daterangepicker id="summary-split" selection_mode="range" visible_months_count={2} disabled_weekdays="0,6" disabled_dates_handling="split" placeholder="Select range" />
              <small>Shows count of separate periods (weekends excluded)</small>
            </div>
            <div class="form-group">
              <label>Nights Only Display</label>
              <.web_daterangepicker id="summary-nights" selection_mode="range" visible_months_count={2} placeholder="Select dates" />
              <small>Custom format showing only nights</small>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Inline Calendar Display</h2>
          <.tip><code>positioning_mode="inline"</code></.tip>
          <p>Display the calendar as a static block element (not a popup).</p>
          <div class="grid">
            <div class="form-group">
              <label>Inline Single Date Calendar</label>
              <.web_daterangepicker id="inline-single" selection_mode="single" positioning_mode="inline" />
              <small>No input field - calendar always visible</small>
              <div id="inline-single-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
            <div class="form-group">
              <label>Inline Range Calendar (2 months)</label>
              <.web_daterangepicker id="inline-range" selection_mode="range" positioning_mode="inline" visible_months_count={2} />
              <small>Perfect for booking widgets and dashboards</small>
              <div id="inline-range-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
            <div class="form-group">
              <label>Inline with Disabled Weekends</label>
              <.web_daterangepicker id="inline-disabled" selection_mode="range" positioning_mode="inline" disabled_weekdays="0,6" disabled_dates_handling="block" />
              <small>Great for business day selection</small>
              <div id="inline-disabled-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
          </div>

          <div class="grid">
            <div class="form-group">
              <label>Inline with Special Dates</label>
              <.web_daterangepicker id="inline-holidays" selection_mode="single" positioning_mode="inline" />
              <small>Shows holidays and events</small>
              <div id="inline-holidays-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
            <div class="form-group">
              <label>Inline with Smart Messages</label>
              <.web_daterangepicker id="inline-messages" selection_mode="range" positioning_mode="inline" visible_months_count={2} />
              <small>Select dates to see traffic alerts and pricing suggestions. Uses <code>custom-action</code> event for message buttons.</small>
              <div id="inline-messages-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
            <div class="form-group">
              <label>Inline with Async Price (summary loader)</label>
              <small>Select a range — a spinner shows in the <strong>summary</strong> block via <code>showLoader('summary')</code>, then the price is written with <code>showSummary()</code>. Re-selecting cancels the in-flight request (AbortController).</small>
              <.web_daterangepicker id="inline-async-price" selection_mode="range" positioning_mode="inline" visible_months_count={2} />
              <div id="inline-async-price-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
          </div>

          <div class="grid">
            <div class="form-group">
              <label>Inline 2×3 Grid with Unified Navigation</label>
              <.web_daterangepicker id="inline-unified-grid" selection_mode="range" positioning_mode="inline" visible_months_count={6} month_layout="grid" grid_rows={2} grid_columns={3} is_unified_navigation_enabled={true} />
              <small>One navigation header controls all 6 months. Click the date range to open month/year selector.</small>
              <div id="inline-unified-grid-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
          </div>

          <div class="grid">
            <div class="form-group">
              <label>Inline Horizontal with Unified Navigation</label>
              <.web_daterangepicker id="inline-unified-horizontal" selection_mode="range" positioning_mode="inline" visible_months_count={3} is_unified_navigation_enabled={true} />
              <small>Three months side-by-side with unified controls. Individual month headers show only static month/year labels.</small>
              <div id="inline-unified-horizontal-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
          </div>

          <div class="grid">
            <div class="form-group">
              <label>Inline 3×3 Grid with Center Anchor (Index 4)</label>
              <.web_daterangepicker id="inline-unified-center" selection_mode="range" positioning_mode="inline" visible_months_count={9} month_layout="grid" grid_rows={3} grid_columns={3} is_unified_navigation_enabled={true} unified_navigation_anchor_index={4} />
              <small>Navigation uses the CENTER month (May) as anchor. Click prev/next to see all months shift around it.</small>
              <div id="inline-unified-center-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
          </div>

          <div class="grid">
            <div class="form-group">
              <label>Interactive Unified Header (Click to Select Month/Year)</label>
              <.web_daterangepicker id="inline-unified-interactive" selection_mode="range" positioning_mode="inline" visible_months_count={6} month_layout="grid" grid_rows={2} grid_columns={3} is_unified_navigation_enabled={true} is_unified_header_interactive={true} />
              <small>Click the unified header range display to open month/year selector (rolling list).</small>
              <div id="inline-unified-interactive-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
          </div>

          <div class="grid">
            <div class="form-group">
              <label>Custom Year/Month Range (2026-2027, Summer Months Only)</label>
              <.web_daterangepicker id="inline-unified-custom-range" selection_mode="range" positioning_mode="inline" visible_months_count={9} month_layout="grid" grid_rows={3} grid_columns={3} is_unified_navigation_enabled={true} is_unified_header_interactive={true} rolling_year_range="2026-2027" rolling_month_range="6-8" />
              <small>Limited to years 2026-2027 and summer months (June, July, August) with 3x3 grid layout. Tests fixed year range behavior.</small>
              <div id="inline-unified-custom-range-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
          </div>

          <div class="grid">
            <div class="form-group">
              <label>Custom Header Text (Shows Only Anchor Month)</label>
              <.web_daterangepicker id="inline-unified-custom-header" selection_mode="range" positioning_mode="inline" visible_months_count={9} month_layout="grid" grid_rows={3} grid_columns={3} is_unified_navigation_enabled={true} unified_navigation_anchor_index={4} />
              <small>Uses getUnifiedHeaderCallback to display only the center (anchor) month instead of full range.</small>
              <div id="inline-unified-custom-header-output" style="margin-top: 8px; font-size: 0.875rem; color: #666;"></div>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Position Control</h2>
          <.tip><code>calendar_placement="bottom-start"</code> (top/bottom · -start/-end)</.tip>
          <p>Control where the popup appears relative to the input field.</p>
          <div class="grid">
            <div class="form-group">
              <label>Bottom Center (default for grid)</label>
              <.web_daterangepicker selection_mode="single" calendar_placement="bottom" placeholder="YYYY-MM-DD" />
              <small>Centered below the input</small>
            </div>
            <div class="form-group">
              <label>Bottom Start (default for horizontal)</label>
              <.web_daterangepicker selection_mode="single" calendar_placement="bottom-start" placeholder="YYYY-MM-DD" />
              <small>Left-aligned below the input</small>
            </div>
            <div class="form-group">
              <label>Bottom End</label>
              <.web_daterangepicker selection_mode="single" calendar_placement="bottom-end" placeholder="YYYY-MM-DD" />
              <small>Right-aligned below the input</small>
            </div>
            <div class="form-group">
              <label>Top Center</label>
              <.web_daterangepicker selection_mode="single" calendar_placement="top" placeholder="YYYY-MM-DD" />
              <small>Centered above the input</small>
            </div>
            <div class="form-group">
              <label>Top Start</label>
              <.web_daterangepicker selection_mode="single" calendar_placement="top-start" placeholder="YYYY-MM-DD" />
              <small>Left-aligned above the input</small>
            </div>
            <div class="form-group">
              <label>Top End</label>
              <.web_daterangepicker selection_mode="single" calendar_placement="top-end" placeholder="YYYY-MM-DD" />
              <small>Right-aligned above the input</small>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Keyboard Shortcuts</h2>
          <ul class="features">
            <li><strong>↑ ↓</strong> - Navigate up/down by week</li>
            <li><strong>← →</strong> - Navigate left/right by day</li>
            <li><strong>Ctrl+← / Ctrl+→</strong> - Previous / next month</li>
            <li><strong>Home</strong> - First day of current month</li>
            <li><strong>End</strong> - Last day of current month</li>
            <li><strong>Ctrl+Home</strong> - January 1st of current year (repeat for previous year)</li>
            <li><strong>Ctrl+End</strong> - December 31st of current year (repeat for next year)</li>
            <li><strong>PageUp / PageDown</strong> - Previous / next month</li>
            <li><strong>Enter</strong> - Select focused day</li>
            <li><strong>Escape</strong> - Close calendar</li>
            <li><strong>Tab / Shift+Tab</strong> - Switch between month columns (multi-month mode)</li>
            <li><strong>T</strong> - Jump to today</li>
          </ul>
        </div>

        <div class="card">
          <h2>Features</h2>
          <ul class="features">
            <li>🎯 <strong>Input Masking:</strong> Auto-format dates as you type</li>
            <li>⌨️ <strong>Keyboard Navigation:</strong> Full keyboard support for accessibility</li>
            <li>📅 <strong>Rolling Selector:</strong> Quick month/year selection with scrollable lists</li>
            <li>📊 <strong>Multi-Month:</strong> Show multiple months side by side</li>
            <li>🎨 <strong>Themeable:</strong> All styles use CSS custom properties (--drp-*)</li>
            <li>🖱️ <strong>Drag-to-Adjust:</strong> Drag range endpoints to adjust selection</li>
            <li>🌐 <strong>Multiple Formats:</strong> YYYY-MM-DD, DD.MM.YYYY, MM/DD/YYYY, etc.</li>
            <li>🌍 <strong>Internationalization:</strong> Built-in locales (en, de, fr, es) with auto-detection and custom strings</li>
            <li>🌍 <strong>Locale-Aware:</strong> Auto-detect week start day from user's locale</li>
            <li>🚫 <strong>Date Restrictions:</strong> Min/max dates, disabled days/dates, custom logic</li>
            <li>🎉 <strong>Special Dates:</strong> Highlight holidays, events with labels & styling</li>
            <li>✨ <strong>Modern:</strong> Web Component with Shadow DOM</li>
          </ul>
        </div>

        <div class="card">
          <h2>Programmatic API</h2>
          <div class="form-group">
            <label>API Demo</label>
            <.web_daterangepicker id="api-demo" selection_mode="range" />
            <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
              <button data-api-action="show" data-api-target="api-demo" style="padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; cursor: pointer;">Show</button>
              <button data-api-action="hide" data-api-target="api-demo" style="padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; cursor: pointer;">Hide</button>
              <button data-api-action="toggle" data-api-target="api-demo" style="padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; cursor: pointer;">Toggle</button>
              <button data-api-action="clear" data-api-target="api-demo" style="padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; cursor: pointer;">Clear</button>
              <button data-api-action="get" data-api-target="api-demo" style="padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; cursor: pointer;">Get Value</button>
            </div>
          </div>
          <pre class="code">{@api_code}</pre>
        </div>

        <div class="card">
          <h2>Usage</h2>
          <pre class="code">{@usage_code}</pre>
        </div>
      </div>
      <.live_component module={TestAppWeb.Examples.ServerEventsPanel} id="srv-basic" selection_mode="range" />
    </.example_page>
    """
  end
end
