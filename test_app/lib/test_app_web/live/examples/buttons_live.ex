defmodule TestAppWeb.Examples.ButtonsLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components
  import TestAppWeb.Examples.SharedComponents

  # Mirrors upstream `examples-buttons.html`. All the actionButtons wiring, external
  # controls, and multiple-mode output live in priv/static/assets/demos.js as the
  # `ButtonsDemo` phx-hook wrapping this page.

  def mount(_params, _session, socket) do
    {:ok, assign(socket, page_title: "Button Configuration — keen_web_daterangepicker")}
  end

  def render(assigns) do
    ~H"""
    <style>
      .picker-with-clear { display: flex; align-items: flex-start; gap: 0.5rem; }
      .picker-with-clear web-daterangepicker { flex: 1; }
      .clear-btn { background: #ef4444; color: white; border: none; border-radius: 4px; width: 32px; height: 32px; font-size: 1.25rem; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
      .clear-btn:hover { background: #dc2626; }
      .output-box { padding: 1rem; background: #f8f9fa; border: 1px solid #dee2e6; border-radius: 4px; font-family: 'Courier New', monospace; font-size: 0.875rem; margin-top: 1rem; white-space: pre-wrap; }
      .external-buttons { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem; }
      .external-buttons button { padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; background: white; cursor: pointer; }
      .external-buttons button.clear { background: #ef4444; color: white; border: none; }
      .info-box { background: #eff6ff; border-left: 4px solid #3b82f6; padding: 1rem; margin: 1rem 0; border-radius: 0.25rem; }
    </style>

    <.example_page
      icon="🎯"
      title="Button Configuration"
      subtitle="Control button visibility, create custom presets, and enable multi-range selection"
    >
      <div id="buttons-demo" phx-hook="ButtonsDemo">
        <div class="card">
          <h2>1. Button & Summary Visibility Control</h2>
          <.tip><code>{"is_today_button_shown={false}"}</code> · <code>{"is_clear_button_shown={false}"}</code> · <code>{"is_apply_button_shown={false}"}</code> · <code>{"is_summary_shown={false}"}</code></.tip>
          <p>Use attributes to show/hide built-in buttons (Today, Clear, Apply) and the range-mode days/nights summary.</p>
          <div class="grid">
            <div class="form-group">
              <label>No Buttons (Manual Close Only)</label>
              <small>is-today-button-shown="false" is-clear-button-shown="false" is-apply-button-shown="false"</small>
              <.web_daterangepicker selection_mode="range" is_today_button_shown={false} is_clear_button_shown={false} is_apply_button_shown={false} />
            </div>
            <div class="form-group">
              <label>Only Clear Button</label>
              <small>is-today-button-shown="false" is-apply-button-shown="false"</small>
              <.web_daterangepicker selection_mode="range" is_today_button_shown={false} is_apply_button_shown={false} />
            </div>
            <div class="form-group">
              <label>Only Apply Button</label>
              <small>auto-close="apply" is-today-button-shown="false" is-clear-button-shown="false"</small>
              <.web_daterangepicker selection_mode="range" auto_close="apply" is_today_button_shown={false} is_clear_button_shown={false} />
            </div>
            <div class="form-group">
              <label>No Summary (Range Mode)</label>
              <small>is-summary-shown="false" — hides the days/nights count line entirely (no empty-div jump)</small>
              <.web_daterangepicker selection_mode="range" is_summary_shown={false} />
            </div>
          </div>
          <div class="code-block"><pre><code>{cb(:c1)}</code></pre></div>
        </div>

        <div class="card">
          <h2>1b. Modal Display Mode (centered overlay)</h2>
          <.tip><code>positioning_mode="modal"</code></.tip>
          <p>Set <code>positioning-mode="modal"</code> to render the calendar as a centered overlay with a backdrop scrim instead of anchoring to the input. Helpful on small screens where multi-month layouts horizontally overflow.</p>
          <div class="grid">
            <div class="form-group">
              <label>Single-month modal</label>
              <small>positioning-mode="modal" — click input or button to open</small>
              <.web_daterangepicker id="modal-single" selection_mode="range" positioning_mode="modal" />
              <button data-open="modal-single" style="margin-top: 0.5rem;">Open modal</button>
            </div>
            <div class="form-group">
              <label>Multi-month modal (3 columns)</label>
              <small>visible-months-count="3" — would overflow horizontally on mobile in floating mode; in modal it fits and scrolls vertically</small>
              <.web_daterangepicker id="modal-multi" selection_mode="range" positioning_mode="modal" visible_months_count={3} />
              <button data-open="modal-multi" style="margin-top: 0.5rem;">Open modal</button>
            </div>
            <div class="form-group">
              <label>Grid modal (2×3)</label>
              <small>month-layout="grid" grid-rows="2" grid-columns="3" — six months in a centered grid</small>
              <.web_daterangepicker id="modal-grid" selection_mode="range" positioning_mode="modal" visible_months_count={6} month_layout="grid" grid_rows={2} grid_columns={3} is_unified_navigation_enabled={true} />
              <button data-open="modal-grid" style="margin-top: 0.5rem;">Open modal</button>
            </div>
            <div class="form-group">
              <label>Auto-engage modal at small viewports</label>
              <small>positioning-mode="floating" mobile-modal-breakpoint="768px" mobile-modal-min-height="500px" — floating when there's enough room, modal when viewport is too narrow OR too short (resize the window to test)</small>
              <.web_daterangepicker id="modal-auto" selection_mode="range" positioning_mode="floating" mobile_modal_breakpoint="768px" mobile_modal_min_height="500px" visible_months_count={2} />
            </div>
          </div>
          <div class="code-block"><pre><code>{cb(:c1b)}</code></pre></div>
        </div>

        <div class="card">
          <h2>2. Auto-Close Behavior</h2>
          <.tip><code>auto_close="never | selection | apply"</code></.tip>
          <p>Control when the calendar automatically closes with the <code>auto-close</code> attribute.</p>
          <div class="grid">
            <div class="form-group">
              <label>auto-close="never" (Manual Close Only)</label>
              <small>Calendar NEVER auto-closes, not even with Apply button - user must close manually</small>
              <div class="picker-with-clear">
                <.web_daterangepicker id="autoclose-never" selection_mode="range" auto_close="never" is_today_button_shown={false} is_clear_button_shown={false} is_apply_button_shown={true} />
                <button class="clear-btn" data-clear="autoclose-never" title="Clear selection">&times;</button>
              </div>
            </div>
            <div class="form-group">
              <label>auto-close="selection" (Auto-Close on Selection) - DEFAULT</label>
              <small>Closes when selection completes (click, drag-adjust). Note: Multiple mode never auto-closes</small>
              <div class="picker-with-clear">
                <.web_daterangepicker id="autoclose-selection" selection_mode="range" auto_close="selection" />
                <button class="clear-btn" data-clear="autoclose-selection" title="Clear selection">&times;</button>
              </div>
            </div>
            <div class="form-group">
              <label>auto-close="apply" (Only Apply Closes)</label>
              <small>Only the Apply button closes the calendar</small>
              <div class="picker-with-clear">
                <.web_daterangepicker id="autoclose-apply" selection_mode="range" auto_close="apply" />
                <button class="clear-btn" data-clear="autoclose-apply" title="Clear selection">&times;</button>
              </div>
            </div>
          </div>
          <div class="code-block"><pre><code>{cb(:c2)}</code></pre></div>
        </div>

        <div class="card">
          <h2>3. Custom Preset Buttons (JavaScript)</h2>
          <.tip>JS: <code>el.actionButtons = [{"{ action: 'custom', text, onClick }"}]</code></.tip>
          <p>Add custom buttons with preset date ranges using the JavaScript API.</p>
          <div class="form-group">
            <label>Date Picker with Preset Shortcuts</label>
            <small>Buttons: Last Week, Next Week, Next Month</small>
            <.web_daterangepicker id="preset-picker" selection_mode="range" />
          </div>
          <div class="code-block"><pre><code>{cb(:c3)}</code></pre></div>
        </div>

        <div class="card">
          <h2>4. Multiple Selection Mode</h2>
          <.tip><code>selection_mode="multiple"</code></.tip>
          <p>Allow selecting multiple individual dates or ranges programmatically.</p>
          <div class="form-group">
            <label>Multiple Date Selection</label>
            <small>Click dates to toggle selection (selection-mode="multiple")</small>
            <.web_daterangepicker id="multi-picker" selection_mode="multiple" positioning_mode="inline" visible_months_count={2} />
            <div class="output-box" id="multi-output">No selections yet</div>
          </div>
          <div class="code-block"><pre><code>{cb(:c4)}</code></pre></div>
        </div>

        <div class="card">
          <h2>5. External Button Control (Programmatic API)</h2>
          <.tip>JS prop: <code>el.selectedRanges = [{"{ start, end }"}]</code></.tip>
          <p>Control the picker from external buttons using reactive properties.</p>
          <div class="form-group">
            <label>Picker Controlled by External Buttons</label>
            <small>Use the buttons below to set ranges programmatically</small>
            <div class="external-buttons">
              <button data-ext="today">Today</button>
              <button data-ext="yesterday">Yesterday</button>
              <button data-ext="lastweek">Last 7 Days</button>
              <button data-ext="thismonth">This Month</button>
              <button data-ext="lastmonth">Last Month</button>
              <button data-ext="quarter">This Quarter</button>
              <button class="clear" data-ext="clear">Clear</button>
            </div>
            <.web_daterangepicker id="external-picker" selection_mode="range" positioning_mode="inline" visible_months_count={2} />
            <div class="output-box" id="external-output">No selection</div>
          </div>
          <div class="code-block"><pre><code>{cb(:c5)}</code></pre></div>
        </div>

        <div class="card">
          <h2>6. Conditional Button Visibility (JavaScript)</h2>
          <.tip>JS: <code>isVisibleCallback: (ctx) => boolean</code> · ctx.picker is the instance</.tip>
          <p>Show/hide buttons based on picker state using the <code>isVisibleCallback</code> function.</p>
          <div class="form-group">
            <label>Context-Aware Buttons</label>
            <small>Apply button only shows when a range is selected (calendar stays open with auto-close="apply")</small>
            <.web_daterangepicker id="conditional-picker" selection_mode="range" auto_close="apply" />
          </div>
          <div class="code-block"><pre><code>{cb(:c6)}</code></pre></div>
        </div>

        <div class="card">
          <h2>7. Dynamic Disabled State (isDisabledCallback)</h2>
          <.tip>JS: <code>isDisabledCallback: (ctx) => boolean</code> · ctx.picker is the instance</.tip>
          <p>Enable/disable buttons dynamically based on picker state.</p>
          <div class="form-group">
            <label>State-Aware Button Disabling</label>
            <small>Apply disabled until both dates selected, Clear disabled when no selection</small>
            <.web_daterangepicker id="disabled-picker" selection_mode="range" auto_close="never" />
          </div>
          <div class="code-block"><pre><code>{cb(:c7)}</code></pre></div>
        </div>

        <div class="card">
          <h2>8. Dynamic Button Text (getTextCallback)</h2>
          <.tip>JS: <code>getTextCallback: (ctx) => string</code> · ctx.picker is the instance</.tip>
          <p>Change button text dynamically based on picker state.</p>
          <div class="form-group">
            <label>Dynamic Text Updates</label>
            <small>Apply button shows day count, Clear shows what will be cleared</small>
            <.web_daterangepicker id="text-picker" selection_mode="range" auto_close="never" />
          </div>
          <div class="code-block"><pre><code>{cb(:c8)}</code></pre></div>
        </div>

        <div class="card">
          <h2>9. Dynamic CSS Classes (getClassCallback)</h2>
          <.tip>JS: <code>getClassCallback: (ctx) => string | string[]</code> · ctx.picker is the instance</.tip>
          <p>Apply dynamic CSS classes to buttons based on picker state. Callback can return a single string or array of strings.</p>
          <div class="form-group">
            <label>Dynamic Styling</label>
            <small>Apply button changes color based on completion, Clear button becomes red when selection exists</small>
            <.web_daterangepicker id="css-picker" selection_mode="range" auto_close="apply" />
          </div>
          <div class="code-block"><pre><code>{cb(:c9)}</code></pre></div>
        </div>

        <div class="card">
          <h2>10. Dynamic Tooltips (getTooltipCallback)</h2>
          <.tip>JS: <code>getTooltipCallback: (ctx) => string</code> · ctx.picker is the instance</.tip>
          <p>Show contextual tooltips that change based on picker state. Hover over buttons to see dynamic tooltips.</p>
          <div class="form-group">
            <label>Context-Aware Tooltips</label>
            <small>Tooltips update based on selection state and provide helpful context</small>
            <.web_daterangepicker id="tooltip-picker" selection_mode="range" auto_close="apply" />
          </div>
          <div class="code-block"><pre><code>{cb(:c10)}</code></pre></div>
        </div>

        <div class="card">
          <h2>11. Combined Features & Priority System</h2>
          <p>Demonstrates callback priority: <code>*Callback</code> functions override static properties when both are present.</p>
          <div class="info-box">
            <strong>Priority Chain:</strong><br />
            • Visibility: <code>isVisibleCallback → isVisible → true</code><br />
            • Disabled: <code>isDisabledCallback → isDisabled → false</code><br />
            • Text: <code>getTextCallback → text → action</code><br />
            • Class: <code>getClassCallback → cssClass → ''</code><br />
            • Tooltip: <code>getTooltipCallback → tooltip → ''</code>
          </div>
          <div class="form-group">
            <label>All Features Combined</label>
            <small>Clear button uses all callbacks simultaneously, demonstrating callback priority</small>
            <.web_daterangepicker id="priority-picker" selection_mode="range" auto_close="apply" />
          </div>
          <div class="code-block"><pre><code>{cb(:c11)}</code></pre></div>
        </div>

        <div class="card">
          <h2>12. Advanced Custom Actions (Business Use Cases)</h2>
          <p>Real-world examples of custom buttons for common business scenarios.</p>
          <div class="form-group">
            <label>Business Period Presets</label>
            <small>Quick access to fiscal quarters, business weeks, and rolling periods</small>
            <.web_daterangepicker id="advanced-picker" selection_mode="range" auto_close="never" />
          </div>
          <div class="code-block"><pre><code>{cb(:c12)}</code></pre></div>
        </div>

        <div class="card">
          <h2>13. Icons in Buttons (Font Awesome)</h2>
          <p>Add icons to buttons using HTML in the <code>text</code> property. Works with Font Awesome, Material Icons, or any icon library.</p>
          <div class="info-box">
            <strong>Note:</strong> Since the calendar uses Shadow DOM, you must import Font Awesome inside the shadow root using <code>@import</code> in <code>customStylesCallback</code>. The <code>text</code> property accepts HTML, allowing you to include <code>&lt;i&gt;</code> or <code>&lt;svg&gt;</code> elements.
          </div>
          <div class="form-group">
            <label>Buttons with Icons</label>
            <small>Visual enhancement using Font Awesome icons</small>
            <.web_daterangepicker id="icon-picker" selection_mode="range" auto_close="never" />
          </div>
          <div class="code-block"><pre><code>{cb(:c13)}</code></pre></div>
        </div>

        <div class="card">
          <h2>14. ActionButton API Reference</h2>
          <p>Complete reference for all <code>ActionButton</code> interface properties.</p>
          <h3>Core Properties</h3>
          <table style="width: 100%; border-collapse: collapse; margin: 1rem 0;">
            <thead><tr style="background: #f3f4f6; text-align: left;"><th style="padding: 0.75rem; border: 1px solid #e5e7eb;">Property</th><th style="padding: 0.75rem; border: 1px solid #e5e7eb;">Type</th><th style="padding: 0.75rem; border: 1px solid #e5e7eb;">Required</th><th style="padding: 0.75rem; border: 1px solid #e5e7eb;">Description</th></tr></thead>
            <tbody>
              <tr><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>action</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>'today' | 'clear' | 'apply' | 'custom'</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">✓</td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Button action type. Use 'custom' for custom onClick handlers.</td></tr>
              <tr><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>text</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>string</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">✓</td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Button label (supports HTML for icons).</td></tr>
              <tr><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>onClick</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>(picker) => void</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Custom click handler (required for action: 'custom').</td></tr>
            </tbody>
          </table>
          <h3>Dynamic Callbacks (Override Static Properties)</h3>
          <table style="width: 100%; border-collapse: collapse; margin: 1rem 0;">
            <thead><tr style="background: #f3f4f6; text-align: left;"><th style="padding: 0.75rem; border: 1px solid #e5e7eb;">Property</th><th style="padding: 0.75rem; border: 1px solid #e5e7eb;">Type</th><th style="padding: 0.75rem; border: 1px solid #e5e7eb;">Description</th></tr></thead>
            <tbody>
              <tr><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>isVisibleCallback</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>(picker) => boolean</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Dynamic visibility control based on picker state.</td></tr>
              <tr><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>isDisabledCallback</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>(picker) => boolean</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Dynamic disabled state based on picker state.</td></tr>
              <tr><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>getTextCallback</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>(picker) => string</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Dynamic button text based on picker state.</td></tr>
              <tr><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>getClassCallback</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>(picker) => string | string[]</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Dynamic CSS classes (single string or array).</td></tr>
              <tr><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>getTooltipCallback</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>(picker) => string</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Dynamic tooltip text based on picker state.</td></tr>
            </tbody>
          </table>
          <h3>Priority System</h3>
          <p>When both static properties and callbacks are defined, callbacks take priority:</p>
          <div class="code-block"><pre><code>{cb(:priority)}</code></pre></div>
        </div>
      </div>

      <.live_component module={TestAppWeb.Examples.ServerEventsPanel} id="srv-buttons" selection_mode="range" />
    </.example_page>
    """
  end

  defp cb(:c1),
    do: ~S"""
    // HTML attributes control built-in button visibility
    <web-daterangepicker
      is-today-button-shown="false"
      is-clear-button-shown="false"
      is-apply-button-shown="false">
    </web-daterangepicker>

    // Range mode: hide the days/nights summary block entirely
    <web-daterangepicker selection-mode="range" is-summary-shown="false"></web-daterangepicker>
    """

  defp cb(:c1b),
    do: ~S"""
    // Centered overlay with backdrop — close via Apply, Escape, or backdrop click
    <web-daterangepicker selection-mode="range" positioning-mode="modal"></web-daterangepicker>

    // Open programmatically
    document.querySelector('#picker').isOpen = true;

    // CSS variables for theming
    --drp-modal-gap: 16px;                     /* viewport-edge gap */
    --drp-modal-backdrop-bg: rgba(0,0,0,0.45); /* scrim color */
    --drp-modal-transition: 150ms ease-out;    /* fade timing */
    """

  defp cb(:c2),
    do: ~S"""
    // Auto-close modes: 'never', 'selection' (default), 'apply'
    <web-daterangepicker auto-close="never"></web-daterangepicker>
    <web-daterangepicker auto-close="selection"></web-daterangepicker>
    <web-daterangepicker auto-close="apply"></web-daterangepicker>
    """

  defp cb(:c3),
    do: ~S"""
    const picker = document.querySelector('#preset-picker');

    picker.actionButtons = [
      { action: 'custom', text: 'Last Week', onClick: ({ picker }) => {
          const end = new Date(); const start = new Date();
          start.setDate(end.getDate() - 7);
          picker.selectedRanges = [{ start, end }];   // v2.0.0: start/end are read-only; set via selectedRanges
      } },
      { action: 'custom', text: 'Next Week', onClick: ({ picker }) => { /* ... */ } },
      { action: 'custom', text: 'Next Month', onClick: ({ picker }) => { /* ... */ } },
      { action: 'clear', text: 'Clear' },
      { action: 'apply', text: 'Apply' }
    ];
    """

  defp cb(:c4),
    do: ~S"""
    // Multiple mode: click dates to toggle selection
    <web-daterangepicker selection-mode="multiple"></web-daterangepicker>

    // Get selected dates/ranges
    const dates = picker.selectedDates;    // Individual dates
    const ranges = picker.selectedRanges;  // Date ranges
    """

  defp cb(:c5),
    do: ~S"""
    const picker = document.querySelector('#external-picker');

    // Set a single range programmatically
    picker.selectedRanges = [{ start: new Date('2025-01-01'), end: new Date('2025-01-31') }];

    // Set multiple ranges (for multiple mode)
    picker.selectedRanges = [
      { start: new Date('2025-01-01'), end: new Date('2025-01-07') },
      { start: new Date('2025-01-15'), end: new Date('2025-01-21') }
    ];

    // Control calendar visibility
    picker.isOpen = true;
    picker.isOpen = false;
    """

  defp cb(:c6),
    do: ~S"""
    const picker = document.querySelector('#conditional-picker');

    picker.actionButtons = [
      { action: 'today', text: 'Today' },
      { action: 'clear', text: 'Clear' },
      {
        action: 'apply', text: 'Apply',
        // Only show Apply when both dates are selected
        isVisibleCallback: ({ picker }) => picker.selectedStartDate && picker.selectedEndDate
      }
    ];
    """

  defp cb(:c7),
    do: ~S"""
    const picker = document.querySelector('#disabled-picker');

    picker.actionButtons = [
      { action: 'today', text: 'Today' },
      { action: 'clear', text: 'Clear',
        isDisabledCallback: ({ picker }) => !picker.selectedStartDate && !picker.selectedEndDate },
      { action: 'apply', text: 'Apply',
        isDisabledCallback: ({ picker }) => !picker.selectedStartDate || !picker.selectedEndDate }
    ];
    """

  defp cb(:c8),
    do: ~S"""
    const picker = document.querySelector('#text-picker');

    picker.actionButtons = [
      { action: 'today', text: 'Today' },
      { action: 'clear', text: 'Clear',
        getTextCallback: ({ picker }) => picker.selectedStartDate ? 'Clear Selection' : 'Clear' },
      { action: 'apply', text: 'Apply',
        getTextCallback: ({ picker }) => {
          if (!picker.selectedStartDate || !picker.selectedEndDate) return 'Apply';
          const days = Math.floor((picker.selectedEndDate - picker.selectedStartDate) / 86400000) + 1;
          return `Apply (${days} day${days !== 1 ? 's' : ''})`;
        } }
    ];
    """

  defp cb(:c9),
    do: ~S"""
    const picker = document.querySelector('#css-picker');

    picker.actionButtons = [
      { action: 'today', text: 'Today' },
      { action: 'clear', text: 'Clear', cssClass: 'clear-button',
        getClassCallback: ({ picker }) => {
          const classes = ['clear-button'];
          if (picker.selectedStartDate || picker.selectedEndDate) classes.push('danger');
          return classes;
        } },
      { action: 'apply', text: 'Apply',
        getClassCallback: ({ picker }) =>
          (picker.selectedStartDate && picker.selectedEndDate) ? 'apply-ready' : 'apply-waiting' }
    ];

    picker.customStylesCallback = () => `
      .apply-ready { background: #10b981 !important; color: white !important; }
      .apply-waiting { background: #d1d5db !important; color: #6b7280 !important; }
      .danger { background: #ef4444 !important; color: white !important; }
    `;
    """

  defp cb(:c10),
    do: ~S"""
    const picker = document.querySelector('#tooltip-picker');

    picker.actionButtons = [
      { action: 'today', text: 'Today', tooltip: 'Jump to today',
        getTooltipCallback: ({ picker }) => `Set to ${new Date().toLocaleDateString()}` },
      { action: 'clear', text: 'Clear', tooltip: 'Clear selection',
        getTooltipCallback: ({ picker }) =>
          (!picker.selectedStartDate && !picker.selectedEndDate)
            ? 'No selection to clear' : 'Clear the current date range' },
      { action: 'apply', text: 'Apply',
        getTooltipCallback: ({ picker }) => {
          if (!picker.selectedStartDate || !picker.selectedEndDate) return 'Select both start and end dates';
          const days = Math.floor((picker.selectedEndDate - picker.selectedStartDate) / 86400000) + 1;
          return `Apply ${days}-day range`;
        } }
    ];
    """

  defp cb(:c11),
    do: ~S"""
    const picker = document.querySelector('#priority-picker');

    picker.actionButtons = [
      { action: 'today', text: 'Today' },
      {
        action: 'clear',
        text: 'Clear All',           // Overridden by getTextCallback
        cssClass: 'base-clear',      // Overridden by getClassCallback
        tooltip: 'Static tooltip',   // Overridden by getTooltipCallback
        isVisible: true,             // Overridden by isVisibleCallback
        isDisabled: false,           // Overridden by isDisabledCallback
        isVisibleCallback: ({ picker: p }) => p.selectedStartDate || p.selectedEndDate,
        isDisabledCallback: ({ picker: p }) => !p.selectedStartDate && !p.selectedEndDate,
        getTextCallback: ({ picker: p }) => (p.selectedStartDate || p.selectedEndDate) ? 'Clear Selection' : 'Clear All',
        getClassCallback: ({ picker: p }) => (p.selectedStartDate || p.selectedEndDate) ? 'danger' : 'base-clear',
        getTooltipCallback: ({ picker: p }) => (!p.selectedStartDate && !p.selectedEndDate) ? 'Nothing to clear' : 'Remove current selection'
      }
    ];
    """

  defp cb(:c12),
    do: ~S"""
    const picker = document.querySelector('#advanced-picker');

    picker.actionButtons = [
      { action: 'custom', text: 'Last Business Week', tooltip: 'Select Monday-Friday of last week',
        onClick: ({ picker }) => { /* set Mon-Fri of last week */ } },
      { action: 'custom', text: 'This Quarter', tooltip: 'Select current fiscal quarter',
        onClick: ({ picker }) => { /* set current quarter */ } },
      { action: 'custom', text: 'Year to Date', tooltip: 'From Jan 1 to today',
        onClick: ({ picker }) => { /* set Jan 1 → today */ } },
      { action: 'custom', text: 'Rolling 90 Days', cssClass: 'rolling-period',
        onClick: ({ picker }) => { /* set today-89 → today */ } },
      { action: 'clear', text: 'Clear' },
      { action: 'apply', text: 'Apply' }
    ];
    """

  defp cb(:c13),
    do: ~S"""
    const picker = document.querySelector('#icon-picker');

    picker.actionButtons = [
      { action: 'today', text: '<i class="fa-solid fa-calendar-day"></i> Today', tooltip: 'Jump to today' },
      { action: 'clear', text: '<i class="fa-solid fa-circle-xmark"></i> Clear', cssClass: 'danger-icon' },
      { action: 'apply', text: '<i class="fa-solid fa-circle-check"></i> Apply', cssClass: 'success-icon' }
    ];

    // Import Font Awesome into Shadow DOM and style buttons
    picker.customStylesCallback = () => `
      @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');
      .drp__action { display: inline-flex; align-items: center; gap: 0.375rem; }
      .success-icon { background: #10b981 !important; color: white !important; }
      .danger-icon { background: #ef4444 !important; color: white !important; }
    `;
    """

  defp cb(:priority),
    do: ~S"""
    // Callback priority chain:
    isVisibleCallback → isVisible → true
    isDisabledCallback → isDisabled → false
    getTextCallback → text → action
    getClassCallback → cssClass → ''
    getTooltipCallback → tooltip → ''
    """
end
