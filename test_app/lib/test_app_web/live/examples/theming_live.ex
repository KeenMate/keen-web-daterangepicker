defmodule TestAppWeb.Examples.ThemingLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components
  import TestAppWeb.Examples.SharedComponents

  # Mirrors upstream `examples-theming.html`. The shared rich demo (specialDates, price
  # badges, rich tooltips), the Test-9 classifier data, and the dynamic switcher all live
  # in priv/static/assets/demos.js as the `ThemingDemo` phx-hook wrapping this page.

  def mount(_params, _session, socket) do
    {:ok, assign(socket, page_title: "Theming — keen_web_daterangepicker")}
  end

  def render(assigns) do
    ~H"""
    <style>
      .test-section { background: white; margin-bottom: 2rem; padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 0.5rem; box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1); }
      .test-section h2 { margin-top: 0; margin-bottom: 0.5rem; font-size: 1.25rem; color: #111827; }
      .test-section p { margin-bottom: 1rem; color: #6b7280; }
      .success { margin-top: 1rem; padding: 0.75rem; background-color: #d1fae5; border: 1px solid #10b981; border-radius: 0.375rem; color: #065f46; font-weight: 500; }
      .info { margin-top: 1rem; padding: 0.75rem; background-color: #dbeafe; border: 1px solid #3b82f6; border-radius: 0.375rem; color: #1e40af; }
      web-daterangepicker.theme-green { --drp-accent-color: #10b981; --drp-accent-color-hover: #059669; }
      web-daterangepicker.theme-purple { --drp-accent-color: #8b5cf6; --drp-accent-color-hover: #7c3aed; }
      web-daterangepicker.theme-red { --drp-accent-color: #ef4444; --drp-accent-color-hover: #dc2626; }
      web-daterangepicker.theme-orange { --drp-accent-color: #f97316; --drp-accent-color-hover: #ea580c; }
      web-daterangepicker.theme-dark { --drp-dropdown-bg: #1e293b; --drp-text-primary: #f1f5f9; --drp-text-secondary: #cbd5e1; --drp-border-color: #334155; --drp-accent-color: #3b82f6; --drp-accent-color-hover: #2563eb; --drp-primary-bg: #334155; --drp-primary-bg-hover: #475569; --drp-text-color-on-accent: #ffffff; --drp-button-accent-text-color: #ffffff; }
      web-daterangepicker.custom-large { --base-border-radius-sm: 0.5; --base-border-radius-md: 1.0; --base-border-radius-lg: 1.5; --drp-font-size-base: 1.125rem; --drp-spacing-md: 1.25rem; }
      web-daterangepicker.theme-compact { --drp-spacing-xs: 0.125rem; --drp-spacing-sm: 0.25rem; --drp-spacing-md: 0.5rem; --drp-font-size-base: 0.875rem; --drp-border-radius: 0.25rem; }
      web-daterangepicker.theme-selection-hover { --drp-day-range-bg: #111827; --drp-day-range-color: #ffffff; --drp-day-range-bg-hover: #ffffff; --drp-day-range-color-hover: #111827; --drp-day-selected-bg: #111827; --drp-day-selected-color: #ffffff; --drp-day-selected-bg-hover: #ffffff; --drp-day-selected-color-hover: #111827; }
      web-daterangepicker.theme-selection-contrast { --drp-day-range-bg: #dc2626; --drp-day-range-bg-hover: #fca5a5; --drp-day-range-color: #ffffff; --drp-day-selected-bg: #dc2626; --drp-day-selected-bg-hover: #fca5a5; --drp-day-selected-color: #ffffff; }
      web-daterangepicker.theme-pastel { --drp-dropdown-bg: #fef3c7; --drp-border-color: #fbbf24; --drp-accent-color: #f59e0b; --drp-accent-color-hover: #d97706; --drp-primary-bg: #fed7aa; --drp-primary-bg-hover: #fdba74; --drp-text-color-on-accent: #ffffff; }
      web-daterangepicker.theme-classifier-corporate { --drp-holiday-color: #475569; --drp-event-color: #0ea5e9; --drp-badge-number-bg: #0ea5e9; --drp-badge-count-bg: #475569; --drp-badge-text-bg: #64748b; }
      web-daterangepicker.theme-classifier-festival { --drp-holiday-color: #c026d3; --drp-event-color: #facc15; --drp-holiday-bg-opacity: 0.18; --drp-event-bg-opacity: 0.22; --drp-badge-number-bg: #c026d3; --drp-badge-count-bg: #f97316; --drp-badge-text-bg: #facc15; --drp-badge-text-color: #1e293b; }
    </style>

    <.example_page
      icon="🎭"
      title="Theming"
      subtitle="Customize appearance with CSS custom properties and see multiple themes in action"
    >
      <div id="theming-demo" phx-hook="ThemingDemo">
        <div class="test-section">
          <h2>Overview: How CSS Variable Theming Works</h2>
          <.tip>set <code>--drp-*</code> vars on the element via <code>class="theme-green"</code> — CSS vars pierce Shadow DOM</.tip>
          <div class="info">
            <strong>✅ Shadow DOM + CSS Variables = Powerful Theming</strong><br /><br />
            This component uses <strong>:host</strong> to define CSS variables inside the shadow DOM. This means:
            <ul style="margin: 0.5rem 0 0 1.5rem;">
              <li>Variables are accessible to component styles</li>
              <li>You can override them from your page CSS</li>
              <li>Each instance can have a different theme</li>
            </ul>
          </div>
          <div class="code-block">{cb(:overview)}</div>
          <div class="info" style="margin-top: 1rem;">
            <strong>🎬 Shared rich demo:</strong> Every calendar picker on this page (Tests 1–7 and the dynamic switcher) renders the
            <em>same</em> set of demo data — emoji badges for events 🎂 ☕ 🎉 🎤 🎬, disabled holidays 🎄 🥳,
            dynamic weekend / weekday price badges, and rich HTML tooltips on hover. Open any picker to compare how
            identical content renders under each theme. Time-picker examples (Test 8) intentionally show no calendar data.
          </div>
        </div>

        <div class="test-section">
          <h2>✅ Test 1: Default Theme (Blue)</h2>
          <p>Uses component's default CSS variables</p>
          <label>Select a date range:</label>
          <.web_daterangepicker class="default" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Default theme" />
          <div class="success">✓ If this picker appears with blue accent color, defaults are working</div>
        </div>

        <div class="test-section">
          <h2>✅ Test 2: Color Theme Overrides</h2>
          <p>Override --drp-accent-color to change the theme color</p>
          <label>Green Theme:</label>
          <.web_daterangepicker class="theme-green" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Green theme" />
          <label style="margin-top: 1rem;">Purple Theme:</label>
          <.web_daterangepicker class="theme-purple" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Purple theme" />
          <label style="margin-top: 1rem;">Red Theme:</label>
          <.web_daterangepicker class="theme-red" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Red theme" />
          <label style="margin-top: 1rem;">Orange Theme:</label>
          <.web_daterangepicker class="theme-orange" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Orange theme" />
          <div class="success">✓ If selected dates appear in different colors, CSS variable override is working!</div>
        </div>

        <div class="test-section">
          <h2>✅ Test 3: Dark Theme (Multiple Variables)</h2>
          <p>Overrides multiple variables for complete dark mode</p>
          <label>Select a date range:</label>
          <.web_daterangepicker class="theme-dark" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Dark theme" />
          <div class="success">✓ If calendar has dark background and light text, multiple variable override is working!</div>
          <div class="code-block">{cb(:dark)}</div>
        </div>

        <div class="test-section">
          <h2>✅ Test 4: Custom Sizing & Spacing</h2>
          <p>Overrides spacing, font size, and border radius</p>
          <label>Large with rounded corners:</label>
          <.web_daterangepicker class="custom-large" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Custom large theme" />
          <label style="margin-top: 1rem;">Compact theme:</label>
          <.web_daterangepicker class="theme-compact" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Compact theme" />
          <div class="success">✓ If calendars have different sizes and spacing, sizing overrides are working!</div>
        </div>

        <div class="test-section">
          <h2>✅ Test 5: Range Mode with Themes</h2>
          <p>Range selection works with all themes</p>
          <label>Green theme range:</label>
          <.web_daterangepicker class="theme-green" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Range with green theme" />
          <label style="margin-top: 1rem;">Dark theme range:</label>
          <.web_daterangepicker class="theme-dark" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Range with dark theme" />
          <div class="success">✓ If range selections appear in themed colors, CSS variables work in range mode too!</div>
        </div>

        <div class="test-section">
          <h2>✅ Test 6: Selection Hover States</h2>
          <p>Override hover colors for selected days and range start/end independently from the generic day hover</p>
          <label>Black selection with gray hover (range):</label>
          <.web_daterangepicker class="theme-selection-hover" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Select a range and hover over start/end" />
          <label style="margin-top: 1rem;">Black selection with gray hover (single):</label>
          <.web_daterangepicker class="theme-selection-hover" selection_mode="single" data-rich-demo="" placeholder="Select a date and hover over it" />
          <label style="margin-top: 1rem;">Red selection with light-red hover (range):</label>
          <.web_daterangepicker class="theme-selection-contrast" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Select a range and hover over start/end" />
          <div class="success">✓ Hover over the range start/end days - they should change to the hover color, NOT the generic day hover</div>
          <div class="code-block">{cb(:selection_hover)}</div>
        </div>

        <div class="test-section">
          <h2>✅ Test 7: Pastel Theme (Custom Background)</h2>
          <p>Completely custom color scheme</p>
          <label>Pastel theme:</label>
          <.web_daterangepicker class="theme-pastel" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Pastel theme" />
          <div class="success">✓ Background, borders, and accents all customized</div>
        </div>

        <div class="test-section">
          <h2>✅ Test 8: Time Picker Theming (all four UIs)</h2>
          <.tip>the accent token cascades into all four time UIs — no display-specific overrides</.tip>
          <p>
            All four time UIs — rolls, clock, wheel, compact — consume the same
            <code>--drp-accent-color</code> token used elsewhere. No display-specific overrides needed for color theming.
          </p>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem; margin-top: 1rem;">
            <div>
              <label>Rolls — default (blue)</label>
              <.web_daterangepicker picker_mode="time" positioning_mode="inline" />
            </div>
            <div>
              <label>Rolls — green theme</label>
              <.web_daterangepicker class="theme-green" picker_mode="time" positioning_mode="inline" />
            </div>
            <div>
              <label>Rolls — purple theme</label>
              <.web_daterangepicker class="theme-purple" picker_mode="time" time_format_mask="hh:mm a" positioning_mode="inline" />
            </div>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem; margin-top: 1.5rem;">
            <div>
              <label>Clock — default (blue)</label>
              <.web_daterangepicker picker_mode="time" time_display="clock" time_format_mask="hh:mm a" positioning_mode="inline" />
            </div>
            <div>
              <label>Clock — green theme</label>
              <.web_daterangepicker class="theme-green" picker_mode="time" time_display="clock" time_format_mask="hh:mm a" positioning_mode="inline" />
            </div>
            <div>
              <label>Clock — red theme (h24 dual ring)</label>
              <.web_daterangepicker class="theme-red" picker_mode="time" time_display="clock" positioning_mode="inline" />
            </div>
          </div>
          <div style="margin-top: 1.5rem;">
            <label>Dark theme — rolls + datetime side by side</label>
            <.web_daterangepicker class="theme-dark" picker_mode="datetime" positioning_mode="inline" />
          </div>
          <div style="margin-top: 1.5rem;">
            <label>Pastel theme — clock + datetime</label>
            <.web_daterangepicker class="theme-pastel" picker_mode="datetime" time_display="clock" time_format_mask="hh:mm a" positioning_mode="inline" />
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem; margin-top: 1.5rem;">
            <div>
              <label>Wheel — default (blue)</label>
              <.web_daterangepicker picker_mode="time" time_display="wheel" positioning_mode="inline" />
            </div>
            <div>
              <label>Wheel — green theme (h12)</label>
              <.web_daterangepicker class="theme-green" picker_mode="time" time_display="wheel" time_format_mask="hh:mm a" positioning_mode="inline" />
            </div>
            <div>
              <label>Wheel — red theme</label>
              <.web_daterangepicker class="theme-red" picker_mode="time" time_display="wheel" positioning_mode="inline" />
            </div>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem; margin-top: 1.5rem;">
            <div>
              <label>Compact — default (blue)</label>
              <.web_daterangepicker picker_mode="time" time_display="compact" positioning_mode="inline" />
            </div>
            <div>
              <label>Compact — green theme (h12)</label>
              <.web_daterangepicker class="theme-green" picker_mode="time" time_display="compact" time_format_mask="hh:mm a" positioning_mode="inline" />
            </div>
            <div>
              <label>Compact — purple theme</label>
              <.web_daterangepicker class="theme-purple" picker_mode="time" time_display="compact" positioning_mode="inline" />
            </div>
          </div>
          <div class="success">✓ Accent, background, border, and text-on-accent tokens cascade into all four time pickers without extra overrides.</div>
          <div class="info" style="margin-top: 1rem;">
            <strong>For fine-grained control</strong>, override the time/clock-specific tokens directly — e.g.,
            <code>--drp-clock-hand-color</code>, <code>--drp-clock-face-bg</code>,
            <code>--drp-time-picker-label-color</code>, etc. See the variable list below.
          </div>
        </div>

        <div class="test-section">
          <h2>✓ Test 9: Classifier Retheming (dayClass / badgeClass conventions)</h2>
          <p>
            The picker ships default styling for five consumer-data class names
            (<code>dayClass: 'holiday' | 'event'</code> and <code>badgeClass: 'badge-number' | 'badge-count' | 'badge-text'</code>),
            each backed by overridable CSS variables. Override the variables on the host to recolor every day or badge using that classifier.
          </p>
          <label>Default (red holidays, green events):</label>
          <.web_daterangepicker id="classifier-default" visible_months_count={2} placeholder="Default classifier theme" />
          <label style="margin-top: 1rem;">Corporate (slate holidays, sky-blue events):</label>
          <.web_daterangepicker id="classifier-corporate" class="theme-classifier-corporate" visible_months_count={2} placeholder="Corporate classifier theme" />
          <label style="margin-top: 1rem;">Festival (fuchsia + amber, stronger tints):</label>
          <.web_daterangepicker id="classifier-festival" class="theme-classifier-festival" visible_months_count={2} placeholder="Festival classifier theme" />
          <div class="success">✓ All three pickers receive the same <code>specialDates</code> data; only the variable overrides differ.</div>
          <div class="code-block">{cb(:classifier)}</div>
          <div class="info" style="margin-top: 1rem;">
            <strong>Custom classifier names</strong> (e.g., <code>dayClass: 'salsa'</code>) live outside this convention —
            you ship the CSS via <code>customStylesCallback</code> instead. See the
            <a href="/examples/badges-tooltips">Badges &amp; Tooltips examples</a> for the custom-classifier demo.
          </div>
        </div>

        <div class="test-section">
          <h2>Available CSS Custom Properties</h2>
          <p>All variables you can override with <code>--drp-</code> prefix:</p>
          <h3 style="margin-top: 1.5rem; font-size: 1.1rem;">Colors</h3>
          <div class="code-block">{cb(:props_colors)}</div>
          <h3 style="margin-top: 1.5rem; font-size: 1.1rem;">Spacing</h3>
          <div class="code-block">{cb(:props_spacing)}</div>
          <h3 style="margin-top: 1.5rem; font-size: 1.1rem;">Typography</h3>
          <div class="code-block">{cb(:props_typography)}</div>
          <h3 style="margin-top: 1.5rem; font-size: 1.1rem;">Borders & Other</h3>
          <div class="code-block">{cb(:props_borders)}</div>
          <h3 style="margin-top: 1.5rem; font-size: 1.1rem;">Time Picker (rolls)</h3>
          <div class="code-block">{cb(:props_time)}</div>
          <h3 style="margin-top: 1.5rem; font-size: 1.1rem;">Clock Picker (Material face)</h3>
          <div class="code-block">{cb(:props_clock)}</div>
          <h3 style="margin-top: 1.5rem; font-size: 1.1rem;">Wheel Picker (iOS barrel)</h3>
          <div class="code-block">{cb(:props_wheel)}</div>
          <h3 style="margin-top: 1.5rem; font-size: 1.1rem;">Compact Picker (iOS pills)</h3>
          <div class="code-block">{cb(:props_compact)}</div>
        </div>

        <div class="test-section">
          <h2>Dynamic Theme Switching</h2>
          <.tip>swap the element's <code>class</code> at runtime (buttons wired in <code>demos.js</code>)</.tip>
          <p>Change themes at runtime with JavaScript</p>
          <label>Dynamic theme picker:</label>
          <.web_daterangepicker id="dynamic-picker" class="theme-green" selection_mode="range" visible_months_count={2} data-rich-demo="" placeholder="Dynamic theme" />
          <div style="margin-top: 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
            <button data-theme="default" style="padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; cursor: pointer; background: #3b82f6; color: white;">Blue</button>
            <button data-theme="theme-green" style="padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; cursor: pointer; background: #10b981; color: white;">Green</button>
            <button data-theme="theme-purple" style="padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; cursor: pointer; background: #8b5cf6; color: white;">Purple</button>
            <button data-theme="theme-red" style="padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; cursor: pointer; background: #ef4444; color: white;">Red</button>
            <button data-theme="theme-dark" style="padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; cursor: pointer; background: #1f2937; color: white;">Dark</button>
          </div>
          <div class="code-block" style="margin-top: 1rem;">{cb(:dynamic)}</div>
        </div>
      </div>

      <.live_component module={TestAppWeb.Examples.ServerEventsPanel} id="srv-theming" selection_mode="range" />
    </.example_page>
    """
  end

  # -- code-block contents (raw text; kept out of the template so their braces don't
  #    collide with HEEx interpolation) --------------------------------------------
  defp cb(:overview),
    do: ~S"""
    /* Your page CSS */
    web-daterangepicker.theme-green {
      --drp-accent-color: #10b981;
      --drp-accent-color-hover: #059669;
    }
    """

  defp cb(:dark),
    do: ~S"""
    web-daterangepicker.theme-dark {
      --drp-dropdown-bg: #1e293b;
      --drp-text-primary: #f1f5f9;
      --drp-text-secondary: #cbd5e1;
      --drp-border-color: #334155;
      --drp-accent-color: #3b82f6;
      --drp-accent-color-hover: #2563eb;
      --drp-primary-bg: #334155;
      --drp-primary-bg-hover: #475569;
      --drp-text-color-on-accent: #ffffff;
      --drp-button-accent-text-color: #ffffff;
    }
    """

  defp cb(:selection_hover),
    do: ~S"""
    /* Full color inversion on hover */
    web-daterangepicker.theme-selection-hover {
      /* Range start/end: black bg + white text */
      --drp-day-range-bg: #111827;
      --drp-day-range-color: #ffffff;
      /* Hover: white bg + black text (full inversion) */
      --drp-day-range-bg-hover: #ffffff;
      --drp-day-range-color-hover: #111827;

      /* Single selected: same treatment */
      --drp-day-selected-bg: #111827;
      --drp-day-selected-color: #ffffff;
      --drp-day-selected-bg-hover: #ffffff;
      --drp-day-selected-color-hover: #111827;
    }

    /* Available selection state variables:
       --drp-day-selected-bg            Selected day background
       --drp-day-selected-color         Selected day text color
       --drp-day-selected-bg-hover      Selected day hover background
       --drp-day-selected-color-hover   Selected day hover text color
       --drp-day-range-bg               Range start/end background
       --drp-day-range-color            Range start/end text color
       --drp-day-range-bg-hover         Range start/end hover background
       --drp-day-range-color-hover      Range start/end hover text color */
    """

  defp cb(:classifier),
    do: ~S"""
    /* Override on the host element — every day/badge using that classifier repaints. */
    web-daterangepicker.theme-classifier-corporate {
      --drp-holiday-color: #475569;          /* slate instead of red */
      --drp-event-color:   #0ea5e9;          /* sky blue instead of green */
      --drp-badge-number-bg: #0ea5e9;
      --drp-badge-count-bg:  #475569;
      --drp-badge-text-bg:   #64748b;
    }

    /* All twelve classifier variables you can override: */
    --drp-holiday-color, --drp-holiday-bg-opacity, --drp-holiday-hover-bg-opacity
    --drp-event-color,   --drp-event-bg-opacity,   --drp-event-hover-bg-opacity
    --drp-badge-number-bg, --drp-badge-number-color
    --drp-badge-count-bg,  --drp-badge-count-color
    --drp-badge-text-bg,   --drp-badge-text-color
    """

  defp cb(:props_colors),
    do: ~S"""
    --drp-dropdown-bg           /* Calendar background */
    --drp-border-color          /* Border color */
    --drp-primary-bg            /* Primary background (hover states) */
    --drp-primary-bg-hover      /* Primary background hover */
    --drp-accent-color          /* Accent color (selected, focused) */
    --drp-accent-color-hover    /* Accent color hover */
    --drp-text-primary          /* Primary text color */
    --drp-text-secondary        /* Secondary text color */
    --drp-text-color-on-accent  /* Text on accent backgrounds */
    """

  defp cb(:props_spacing),
    do: ~S"""
    --drp-spacing-xs            /* Extra small spacing */
    --drp-spacing-sm            /* Small spacing */
    --drp-spacing-md            /* Medium spacing */
    --drp-spacing-lg            /* Large spacing */
    --drp-spacing-xl            /* Extra large spacing */
    """

  defp cb(:props_typography),
    do: ~S"""
    --drp-font-size-2xs         /* Extra extra small */
    --drp-font-size-xs          /* Extra small */
    --drp-font-size-sm          /* Small */
    --drp-font-size-base        /* Base font size */
    --drp-font-size-lg          /* Large */
    --drp-font-size-xl          /* Extra large */
    --drp-font-size-2xl         /* Extra extra large */
    --drp-font-weight-medium    /* Medium weight */
    --drp-font-weight-semibold  /* Semibold weight */
    """

  defp cb(:props_borders),
    do: ~S"""
    --drp-border-width-base     /* Base border width */
    --drp-border-radius         /* Border radius */
    --drp-shadow-xl             /* Extra large shadow */
    --drp-transition-fast       /* Fast transition duration */
    """

  defp cb(:props_time),
    do: ~S"""
    --drp-time-picker-gap              /* Gap between roll columns */
    --drp-time-picker-padding          /* Padding around the time picker block */
    --drp-time-picker-roll-min-width   /* Minimum column width */
    --drp-time-picker-roll-min-height  /* Minimum roll height (~5-6 items visible) */
    --drp-time-picker-label-color      /* Section label + column headers */
    --drp-time-picker-label-font-size  /* Label font size */
    --drp-time-picker-main-gap         /* Gap between calendar and rolls in datetime mode */
    --drp-datetime-min-width           /* Popover width floor in datetime mode (560px default) */
    """

  defp cb(:props_clock),
    do: ~S"""
    --drp-clock-size                       /* Dial square size (280px default) */
    --drp-clock-face-bg                    /* Dial background circle */
    --drp-clock-radius-outer               /* Outer hour-ring radius */
    --drp-clock-radius-inner               /* Inner hour-ring radius (h24 only) */
    --drp-clock-radius-minute              /* Minute-ring radius */
    --drp-clock-number-size                /* Number button diameter */
    --drp-clock-number-size-inner          /* Inner-ring button diameter */
    --drp-clock-number-color               /* Number color */
    --drp-clock-number-bg-hover            /* Number hover background */
    --drp-clock-number-bg-selected         /* Selected number background (defaults to accent) */
    --drp-clock-number-color-selected      /* Selected number color */
    --drp-clock-hand-color                 /* Hand + center pivot color (defaults to accent) */
    --drp-clock-hand-width                 /* Hand thickness */
    --drp-clock-header-digit-font-size     /* HH:MM big-digit size */
    --drp-clock-header-digit-color         /* Inactive digit color */
    --drp-clock-header-digit-color-active  /* Active digit (current step) color */
    --drp-clock-ampm-bg-selected           /* AM/PM toggle selected background */
    """

  defp cb(:props_wheel),
    do: ~S"""
    --drp-wheel-bg                         /* Barrel background (whole row) */
    --drp-wheel-band-bg                    /* Center selection band fill */
    --drp-wheel-item-height                /* Per-item row height (also drives band height + fade) */
    --drp-wheel-item-font-size             /* Digit font size */
    --drp-wheel-item-color                 /* Off-center item color */
    --drp-wheel-item-color-hover           /* Hover color */
    --drp-wheel-item-color-selected        /* Centered item color (defaults to accent) */
    --drp-wheel-column-gap                 /* Gap between columns */
    --drp-wheel-column-min-width           /* Floor per column */
    --drp-wheel-ampm-min-width             /* Narrower floor for AM/PM column */
    --drp-wheel-min-height                 /* Barrel height (~180px default — 5-6 items visible) */
    --drp-wheel-fade-height                /* Top/bottom gradient height */
    """

  defp cb(:props_compact),
    do: ~S"""
    --drp-compact-pill-bg                  /* Pill background (defaults to accent @ 12% alpha) */
    --drp-compact-pill-bg-hover            /* Pill hover background */
    --drp-compact-pill-color               /* Committed pill text (defaults to accent) */
    --drp-compact-pill-color-uncommitted   /* Pill text before user has typed */
    --drp-compact-pill-font-size           /* Pill digit size */
    --drp-compact-pill-padding-v           /* Pill vertical padding */
    --drp-compact-pill-padding-h           /* Pill horizontal padding */
    --drp-compact-pill-focus-ring          /* Outline ring while editing (defaults to accent) */
    --drp-compact-sep-color                /* ':' separator color */
    --drp-compact-ampm-bg                  /* AM/PM button background (unselected) */
    --drp-compact-ampm-bg-selected         /* AM/PM button background (selected, defaults to accent) */
    --drp-compact-ampm-color               /* AM/PM unselected text */
    --drp-compact-ampm-color-selected      /* AM/PM selected text */
    """

  defp cb(:dynamic),
    do: ~S"""
    // Switch theme dynamically
    const picker = document.getElementById('dynamic-picker');

    function switchTheme(newTheme) {
      picker.className = newTheme;
    }
    """
end
