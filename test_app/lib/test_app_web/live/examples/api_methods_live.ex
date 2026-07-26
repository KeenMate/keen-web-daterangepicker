defmodule TestAppWeb.Examples.ApiMethodsLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components
  import TestAppWeb.Examples.SharedComponents

  # Mirrors upstream `examples-api-methods.html`. All the button wiring (show/hide/toggle,
  # get/set value, clearSelection, selectedDate/Ranges, isOpen, picker instance) and the
  # copy-code buttons live in priv/static/assets/demos.js as the `ApiMethodsDemo` hook.

  def mount(_params, _session, socket) do
    {:ok, assign(socket, page_title: "API Methods — keen_web_daterangepicker")}
  end

  def render(assigns) do
    ~H"""
    <style>
      .api-demo { display: flex; flex-direction: column; gap: 1rem; }
      .control-group { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; }
      .control-group button { padding: 0.5rem 1rem; border: 1px solid #ccc; border-radius: 4px; background: white; color: #374151; cursor: pointer; font-size: 0.875rem; }
      .control-group button:hover { background: #f5f5f5; color: #374151; }
      .output-display { padding: 1rem; background: #f8f9fa; border: 1px solid #dee2e6; border-radius: 4px; font-family: 'Courier New', monospace; font-size: 0.875rem; min-height: 2.5rem; }
      .method-signature { background: #f1f3f5; padding: 0.75rem 1rem; border-left: 3px solid #4dabf7; border-radius: 4px; margin: 1rem 0; font-family: 'Courier New', monospace; font-size: 0.875rem; }
      .return-type { color: #0c8599; font-weight: 600; }
      .param-name { color: #c92a2a; }
      .api-table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
      .api-table th, .api-table td { padding: 0.75rem; text-align: left; border-bottom: 1px solid #dee2e6; }
      .api-table th { background: #f8f9fa; font-weight: 600; }
      .api-table code { background: #f1f3f5; padding: 0.2rem 0.4rem; border-radius: 3px; font-size: 0.875rem; }
    </style>

    <.example_page
      icon="🔧"
      title="API Methods"
      subtitle="Control the date picker programmatically using public API methods and properties"
    >
      <div id="api-methods-demo" phx-hook="ApiMethodsDemo">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">1. Show/Hide/Toggle Methods</h2>
            <p class="card-description">Control calendar visibility programmatically. These methods are useful for external triggers, keyboard shortcuts, or conditional UI flows.</p>
          </div>
          <.tip>JS methods: <code>el.show()</code> · <code>el.hide()</code> · <code>el.toggle()</code></.tip>
          <div class="card-content">
            <div class="api-demo">
              <.web_daterangepicker id="picker-1" selection_mode="single" auto_close="never" calendar_placement="top" placeholder="Click buttons to control visibility" />
              <div class="control-group">
                <button id="btn-show" data-calendar-button>Show Calendar</button>
                <button id="btn-hide" data-calendar-button>Hide Calendar</button>
                <button id="btn-toggle" data-calendar-button>Toggle Calendar</button>
              </div>
              <div class="output-display" id="output-1">Calendar state: <span id="state-1">closed</span></div>
            </div>
            <div class="code-block">
              <button class="copy-button">Copy</button>
              <pre><code>{cb(:s1)}</code></pre>
            </div>
            <div class="method-signature">
              <div><span class="return-type">void</span> show()</div>
              <div><span class="return-type">void</span> hide()</div>
              <div><span class="return-type">void</span> toggle()</div>
            </div>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">2. Get/Set Input Value</h2>
            <p class="card-description">Read and write the formatted input value. The format follows the <code>date-format-mask</code> attribute. For range mode, use " - " separator (space-dash-space).</p>
          </div>
          <.tip>JS: <code>el.getInputValue()</code> · <code>el.setInputValue(v)</code></.tip>
          <div class="card-content">
            <div class="api-demo">
              <div style="display: flex; gap: 1rem;">
                <div style="flex: 1;">
                  <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Single Date (YYYY-MM-DD)</label>
                  <.web_daterangepicker id="picker-2a" selection_mode="single" date_format_mask="YYYY-MM-DD" placeholder="YYYY-MM-DD" />
                </div>
                <div style="flex: 1;">
                  <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Date Range (MM/DD/YYYY)</label>
                  <.web_daterangepicker id="picker-2b" selection_mode="range" date_format_mask="MM/DD/YYYY" placeholder="MM/DD/YYYY - MM/DD/YYYY" />
                </div>
              </div>
              <div class="control-group">
                <button id="btn-get-single">Get Single Value</button>
                <button id="btn-set-single">Set Single (+7 days)</button>
                <button id="btn-get-range">Get Range Value</button>
                <button id="btn-set-range">Set Range (today +14)</button>
              </div>
              <div class="output-display" id="output-2">Click buttons to get/set values...</div>
            </div>
            <div class="code-block">
              <button class="copy-button">Copy</button>
              <pre><code>{cb(:s2)}</code></pre>
            </div>
            <div class="method-signature">
              <div><span class="return-type">string</span> getInputValue()</div>
              <div><span class="return-type">void</span> setInputValue(<span class="param-name">value</span>: string)</div>
            </div>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">3. Clear Selection</h2>
            <p class="card-description">Clear the current selection and reset the picker to its initial state. This clears both the input value and internal date state.</p>
          </div>
          <.tip>JS: <code>el.clearSelection()</code></.tip>
          <div class="card-content">
            <div class="api-demo">
              <div style="display: flex; gap: 1rem;">
                <div style="flex: 1;"><.web_daterangepicker id="picker-3a" selection_mode="single" placeholder="Select a date" /></div>
                <div style="flex: 1;"><.web_daterangepicker id="picker-3b" selection_mode="range" visible_months_count={2} placeholder="Select date range" /></div>
              </div>
              <div class="control-group">
                <button id="btn-clear-single">Clear Single Picker</button>
                <button id="btn-clear-range">Clear Range Picker</button>
                <button id="btn-clear-both">Clear Both</button>
              </div>
              <div class="output-display" id="output-3">Selections will be cleared...</div>
            </div>
            <div class="code-block">
              <button class="copy-button">Copy</button>
              <pre><code>{cb(:s3)}</code></pre>
            </div>
            <div class="method-signature"><div><span class="return-type">void</span> clearSelection()</div></div>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">4. Reactive Properties (selectedDate, selectedRanges)</h2>
            <p class="card-description">Access and modify selection using Date objects. These properties are reactive and trigger re-rendering and events when changed.</p>
          </div>
          <.tip>JS props: <code>el.selectedDate</code> · <code>el.selectedRanges</code></.tip>
          <div class="card-content">
            <div class="api-demo">
              <div style="display: flex; gap: 1rem;">
                <div style="flex: 1;">
                  <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Single Mode</label>
                  <.web_daterangepicker id="picker-4a" selection_mode="single" placeholder="Single date picker" />
                </div>
                <div style="flex: 1;">
                  <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Range Mode</label>
                  <.web_daterangepicker id="picker-4b" selection_mode="range" visible_months_count={2} placeholder="Range picker" />
                </div>
              </div>
              <div class="control-group">
                <button id="btn-get-date">Get Single Date</button>
                <button id="btn-set-today">Set Today</button>
                <button id="btn-get-ranges">Get Ranges</button>
                <button id="btn-set-this-week">Set This Week</button>
              </div>
              <div class="output-display" id="output-4">Click buttons to interact with reactive properties...</div>
            </div>
            <div class="code-block">
              <button class="copy-button">Copy</button>
              <pre><code>{cb(:s4)}</code></pre>
            </div>
            <div class="method-signature">
              <div><span class="return-type">Date | null</span> selectedDate</div>
              <div><span class="return-type">DateRange[]</span> selectedRanges</div>
            </div>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">5. Calendar State (isOpen)</h2>
            <p class="card-description">Read the current calendar visibility state. This is useful for conditional logic, UI synchronization, or analytics tracking.</p>
          </div>
          <.tip>JS prop (read-only): <code>el.isOpen</code></.tip>
          <div class="card-content">
            <div class="api-demo">
              <div style="display: flex; gap: 1rem; align-items: flex-start;">
                <.web_daterangepicker id="picker-5" selection_mode="single" placeholder="Click input or buttons" />
                <div class="control-group">
                  <button id="btn-check-state" data-calendar-button>Check State</button>
                  <button id="btn-toggle-5" data-calendar-button>Toggle Calendar</button>
                </div>
              </div>
              <div class="output-display" id="output-5">Calendar state: <span id="state-5">unknown</span></div>
            </div>
            <div class="code-block">
              <button class="copy-button">Copy</button>
              <pre><code>{cb(:s5)}</code></pre>
            </div>
            <div class="method-signature"><div><span class="return-type">boolean</span> isOpen <em>(read-only)</em></div></div>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">6. Picker Instance Access</h2>
            <p class="card-description">Access the underlying DateRangePicker instance for advanced features and internal state. <strong>Note:</strong> This is an advanced API - prefer using web component methods when possible.</p>
          </div>
          <.tip>JS prop (read-only): <code>el.picker</code> — the underlying <code>DateRangePicker</code></.tip>
          <div class="card-content">
            <div class="api-demo">
              <.web_daterangepicker id="picker-6" selection_mode="range" visible_months_count={2} placeholder="Advanced picker" />
              <div class="control-group">
                <button id="btn-get-instance">Get Picker Instance</button>
                <button id="btn-get-internal-state">Get Internal State</button>
              </div>
              <div class="output-display" id="output-6">Click buttons to explore picker instance...</div>
            </div>
            <div class="code-block">
              <button class="copy-button">Copy</button>
              <pre><code>{cb(:s6)}</code></pre>
            </div>
            <div class="method-signature"><div><span class="return-type">DateRangePicker | null</span> picker <em>(read-only)</em></div></div>
            <div style="background: #fff3cd; border: 1px solid #ffc107; border-radius: 4px; padding: 1rem; margin-top: 1rem;">
              <strong>⚠️ Advanced API Warning:</strong>
              <p style="margin: 0.5rem 0 0 0; font-size: 0.875rem;">Direct picker instance access is provided for advanced use cases. Modifying internal state directly may cause unexpected behavior. Always prefer web component methods and properties when available.</p>
            </div>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">7. Complete API Reference</h2>
            <p class="card-description">Full reference of all public methods, properties, and events available on the <code>&lt;web-daterangepicker&gt;</code> component.</p>
          </div>
          <div class="card-content">
            <h3 style="margin-top: 0;">Methods</h3>
            <table class="api-table">
              <thead><tr><th>Method</th><th>Returns</th><th>Description</th></tr></thead>
              <tbody>
                <tr><td><code>show()</code></td><td><code>void</code></td><td>Open the calendar popup</td></tr>
                <tr><td><code>hide()</code></td><td><code>void</code></td><td>Close the calendar popup</td></tr>
                <tr><td><code>toggle()</code></td><td><code>void</code></td><td>Toggle calendar visibility</td></tr>
                <tr><td><code>getInputValue()</code></td><td><code>string</code></td><td>Get formatted input value</td></tr>
                <tr><td><code>setInputValue(value)</code></td><td><code>void</code></td><td>Set formatted input value</td></tr>
                <tr><td><code>clearSelection()</code></td><td><code>void</code></td><td>Clear selection and reset state</td></tr>
                <tr><td><code>setMonthNames(names)</code></td><td><code>void</code></td><td>Set custom month names array</td></tr>
              </tbody>
            </table>
            <h3>Properties</h3>
            <table class="api-table">
              <thead><tr><th>Property</th><th>Type</th><th>Access</th><th>Description</th></tr></thead>
              <tbody>
                <tr><td><code>value</code></td><td><code>string</code></td><td>Read/Write</td><td>Formatted input value (alias for get/setInputValue)</td></tr>
                <tr><td><code>disabled</code></td><td><code>boolean</code></td><td>Read/Write</td><td>Disabled state of the picker</td></tr>
                <tr><td><code>selectedDate</code></td><td><code>Date | null</code></td><td>Read/Write</td><td>Selected date (single mode)</td></tr>
                <tr><td><code>selectedRanges</code></td><td><code>DateRange[]</code></td><td>Read/Write</td><td>Selected ranges (range mode)</td></tr>
                <tr><td><code>selectedDates</code></td><td><code>Date[]</code></td><td>Read/Write</td><td>Selected dates (multiple mode)</td></tr>
                <tr><td><code>isOpen</code></td><td><code>boolean</code></td><td>Read/Write</td><td>Calendar visibility state</td></tr>
                <tr><td><code>selectionMode</code></td><td><code>'single' | 'range'</code></td><td>Read/Write</td><td>Selection mode</td></tr>
                <tr><td><code>dateFormatMask</code></td><td><code>string</code></td><td>Read/Write</td><td>Date format mask (e.g., 'YYYY-MM-DD')</td></tr>
                <tr><td><code>minDate</code></td><td><code>string | undefined</code></td><td>Read/Write</td><td>Minimum selectable date</td></tr>
                <tr><td><code>maxDate</code></td><td><code>string | undefined</code></td><td>Read/Write</td><td>Maximum selectable date</td></tr>
                <tr><td><code>specialDates</code></td><td><code>DecoratedDate[]</code></td><td>Read/Write</td><td>Array of dates with badges/tooltips</td></tr>
                <tr><td><code>disabledDates</code></td><td><code>(Date | string)[]</code></td><td>Read/Write</td><td>Array of disabled dates</td></tr>
                <tr><td><code>picker</code></td><td><code>DateRangePicker | null</code></td><td>Read-only</td><td>Underlying picker instance (advanced)</td></tr>
              </tbody>
            </table>
            <h3>Events</h3>
            <table class="api-table">
              <thead><tr><th>Event</th><th>Detail Type</th><th>Description</th></tr></thead>
              <tbody>
                <tr><td><code>date-select</code></td><td><code>DateSelectDetail</code></td><td>Fired when date(s) selected</td></tr>
                <tr><td><code>change</code></td><td><code>DateSelectDetail</code></td><td>Alias for date-select (same detail)</td></tr>
                <tr><td><code>calendar-open</code></td><td><code>void</code></td><td>Fired when calendar opens</td></tr>
                <tr><td><code>calendar-close</code></td><td><code>void</code></td><td>Fired when calendar closes</td></tr>
                <tr><td><code>input-change</code></td><td><code>string</code></td><td>Fired when input value changes (typing)</td></tr>
              </tbody>
            </table>
            <h3>TypeScript Interfaces</h3>
            <div class="code-block">
              <button class="copy-button">Copy</button>
              <pre><code>{cb(:ts)}</code></pre>
            </div>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">8. Integration Patterns</h2>
            <p class="card-description">Common patterns for integrating the date picker with forms, frameworks, and application state.</p>
          </div>
          <div class="card-content">
            <h3 style="margin-top: 0;">Form Integration</h3>
            <div class="code-block">
              <button class="copy-button">Copy</button>
              <pre><code>{cb(:form)}</code></pre>
            </div>
            <h3>React/Vue Integration</h3>
            <div class="code-block">
              <button class="copy-button">Copy</button>
              <pre><code>{cb(:frameworks)}</code></pre>
            </div>
            <h3>State Synchronization</h3>
            <div class="code-block">
              <button class="copy-button">Copy</button>
              <pre><code>{cb(:state)}</code></pre>
            </div>
          </div>
        </section>
      </div>

      <.live_component module={TestAppWeb.Examples.ServerEventsPanel} id="srv-api-methods" selection_mode="range" />
    </.example_page>
    """
  end

  defp cb(:s1),
    do: ~S"""
    const picker = document.getElementById('picker-1');

    picker.show();    // Show calendar
    picker.hide();    // Hide calendar
    picker.toggle();  // Toggle calendar

    picker.addEventListener('calendar-open', () => console.log('Calendar opened'));
    picker.addEventListener('calendar-close', () => console.log('Calendar closed'));

    // Tip: add data-calendar-button to external trigger buttons to prevent
    // "click outside" from closing the calendar.
    """

  defp cb(:s2),
    do: ~S"""
    const singlePicker = document.getElementById('picker-2a');
    const rangePicker = document.getElementById('picker-2b');

    const singleValue = singlePicker.getInputValue(); // "2025-03-15" or ""
    const rangeValue = rangePicker.getInputValue();   // "01/01/2025 - 01/31/2025" or ""

    singlePicker.setInputValue('2025-03-15');
    rangePicker.setInputValue('01/01/2025 - 01/31/2025');

    singlePicker.setInputValue(''); // clear
    """

  defp cb(:s3),
    do: ~S"""
    const picker = document.getElementById('picker-3a');

    picker.clearSelection();
    console.log(picker.getInputValue()); // ""

    picker.clearSelection();
    picker.setInputValue('2025-12-25');
    """

  defp cb(:s4),
    do: ~S"""
    const singlePicker = document.getElementById('picker-4a');
    const rangePicker = document.getElementById('picker-4b');

    const date = singlePicker.selectedDate;        // Date | null
    singlePicker.selectedDate = new Date('2025-12-25');

    const ranges = rangePicker.selectedRanges;     // [{start, end}] | []
    rangePicker.selectedRanges = [{
      start: new Date('2025-01-01'),
      end: new Date('2025-01-31')
    }];

    singlePicker.selectedDate = null;
    rangePicker.selectedRanges = [];
    """

  defp cb(:s5),
    do: ~S"""
    const picker = document.getElementById('picker-5');

    if (picker.isOpen) console.log('Calendar is visible');
    else console.log('Calendar is hidden');

    function smartToggle() {
      if (picker.isOpen) picker.hide();
      else picker.show();
    }

    picker.addEventListener('calendar-open', () => console.log('isOpen is now:', picker.isOpen));
    picker.addEventListener('calendar-close', () => console.log('isOpen is now:', picker.isOpen));
    """

  defp cb(:s6),
    do: ~S"""
    const component = document.getElementById('picker-6');
    const picker = component.picker;

    if (picker) {
      console.log('Selected start:', picker.selectedStartDate);
      console.log('Selected end:', picker.selectedEndDate);
      console.log('Format info:', picker.formatInfo);
      console.log('Mode:', picker.options.selectionMode);
      console.log('Months to show:', picker.options.visibleMonthsCount);
    } else {
      console.warn('Picker not initialized yet');
    }
    """

  defp cb(:ts),
    do: ~S"""
    interface DateRange { start: Date; end: Date; }

    interface DateSelectDetail {
      formattedValue: string;
      date?: Date;           // Single mode only
      dateRange?: DateRange; // Range mode only
    }

    const picker = document.getElementById('my-picker') as WebDaterangepickerElement;

    picker.addEventListener('date-select', (event: CustomEvent<DateSelectDetail>) => {
      console.log('Formatted:', event.detail.formattedValue);
      if (event.detail.date) console.log('Single date:', event.detail.date);
      if (event.detail.dateRange) console.log('Range:', event.detail.dateRange.start, '-', event.detail.dateRange.end);
    });
    """

  defp cb(:form),
    do: ~S"""
    <form id="booking-form">
      <web-daterangepicker id="check-in" name="check-in-date" selection-mode="single" required></web-daterangepicker>
      <button type="submit">Book Now</button>
    </form>

    <script>
    const form = document.getElementById('booking-form');
    const checkIn = document.getElementById('check-in');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const date = checkIn.selectedDate;
      if (!date) { alert('Please select a check-in date'); return; }
      const formData = new FormData();
      formData.append('check-in', checkIn.getInputValue());
      fetch('/api/booking', { method: 'POST', body: formData });
    });
    </script>
    """

  defp cb(:frameworks),
    do: ~S"""
    // React
    import { useRef, useEffect } from 'react';

    function DatePicker({ value, onChange }) {
      const pickerRef = useRef(null);
      useEffect(() => {
        const picker = pickerRef.current;
        const handleSelect = (e) => onChange(e.detail.formattedValue);
        picker.addEventListener('date-select', handleSelect);
        return () => picker.removeEventListener('date-select', handleSelect);
      }, [onChange]);
      useEffect(() => {
        if (pickerRef.current && value) pickerRef.current.setInputValue(value);
      }, [value]);
      return <web-daterangepicker ref={pickerRef} />;
    }

    // Vue 3
    <template>
      <web-daterangepicker ref="picker" @date-select="handleSelect"></web-daterangepicker>
    </template>
    """

  defp cb(:state),
    do: ~S"""
    // Synchronize with application state
    class DateRangeManager {
      constructor() {
        this.picker = document.getElementById('date-range');
        this.state = { start: null, end: null, formatted: '' };
        this.init();
      }
      init() {
        this.picker.addEventListener('date-select', (e) => {
          if (e.detail.dateRange) {
            this.state.start = e.detail.dateRange.start;
            this.state.end = e.detail.dateRange.end;
            this.state.formatted = e.detail.formattedValue;
            this.onStateChange();
          }
        });
        this.restoreState();
      }
      onStateChange() {
        localStorage.setItem('date-range', JSON.stringify({
          start: this.state.start?.toISOString(),
          end: this.state.end?.toISOString()
        }));
      }
      restoreState() {
        const saved = localStorage.getItem('date-range');
        if (saved) {
          const { start, end } = JSON.parse(saved);
          this.picker.selectedRanges = [{ start: new Date(start), end: new Date(end) }];
        }
      }
    }

    const manager = new DateRangeManager();
    """
end
