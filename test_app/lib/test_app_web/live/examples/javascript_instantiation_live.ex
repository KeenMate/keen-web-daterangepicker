defmodule TestAppWeb.Examples.JavascriptInstantiationLive do
  use TestAppWeb, :live_view

  import TestAppWeb.Examples.SharedComponents

  # Mirrors upstream `examples-javascript-instantiation.html`. This page uses the standalone
  # `DateRangePicker` CLASS attached to plain <input> elements — NOT the LiveView wrapper /
  # web component. The class wiring lives in demos.js as `JavascriptInstantiationDemo`.

  def mount(_params, _session, socket) do
    {:ok, assign(socket, page_title: "JavaScript Instantiation — keen_web_daterangepicker")}
  end

  def render(assigns) do
    ~H"""
    <style>
      .demo-input { width: 100%; padding: 0.5rem 0.75rem; border: 1px solid #d1d5db; border-radius: 0.375rem; font-size: 1rem; transition: border-color 150ms; }
      .demo-input:focus { outline: none; border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1); }
      .output-box { background: #f3f4f6; border: 1px solid #e5e7eb; border-radius: 0.375rem; padding: 1rem; margin-top: 1rem; font-family: 'Courier New', monospace; font-size: 0.875rem; min-height: 3rem; }
      .code-block { position: relative; background: #1f2937; color: #f3f4f6; border-radius: 0.5rem; padding: 1rem; margin: 1rem 0; overflow-x: auto; }
      .code-block pre { margin: 0; font-family: 'Courier New', monospace; font-size: 0.875rem; }
      .copy-button { position: absolute; top: 0.5rem; right: 0.5rem; padding: 0.25rem 0.75rem; background: #374151; color: white; border: none; border-radius: 0.25rem; cursor: pointer; font-size: 0.75rem; }
      .copy-button:hover { background: #4b5563; }
      .info-box { background: #eff6ff; border-left: 4px solid #3b82f6; padding: 1rem; margin: 1rem 0; border-radius: 0.25rem; }
      .warning-box { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 1rem; margin: 1rem 0; border-radius: 0.25rem; }
    </style>

    <.example_page
      icon="🔨"
      title="JavaScript Instantiation"
      subtitle="Create and configure date pickers programmatically for dynamic applications"
    >
      <.note variant="warning" title="About this page">
        This page demonstrates the standalone <code>DateRangePicker</code> <strong>class</strong>
        attached to plain <code>&lt;input&gt;</code> elements — the underlying component, not the
        <code>keen_web_daterangepicker</code> LiveView wrapper. It's included for 1:1 parity with
        upstream; the wrapper itself is shown on every other page.
      </.note>

      <div id="js-instantiation-demo" phx-hook="JavascriptInstantiationDemo">
        <div class="card">
          <h2>Why Use JavaScript Instantiation?</h2>
          <p>While the web component approach (<code>&lt;web-daterangepicker&gt;</code>) is convenient for static configurations, JavaScript instantiation is useful when:</p>
          <ul>
            <li>You need to create pickers dynamically based on user actions or data</li>
            <li>You're working with existing HTML inputs that can't be replaced</li>
            <li>You prefer a programmatic API over HTML attributes</li>
            <li>You need to attach pickers to inputs created by other frameworks</li>
          </ul>
          <div class="warning-box">
            <strong>⚠️ Important:</strong> When using JavaScript instantiation, you must create a regular <code>&lt;input type="text"&gt;</code> element first, then pass it to the <code>DateRangePicker</code> constructor. The class will attach the calendar functionality to your existing input.
          </div>
        </div>

        <div class="card">
          <h2>⚠️ Critical: CSS Requirements</h2>
          <p><strong>Unlike the web component approach, the <code>DateRangePicker</code> class does NOT automatically inject styles.</strong> You MUST import the CSS separately, or you'll see an unstyled matrix of day numbers.</p>
          <div class="warning-box">
            <strong>🚨 Common Mistake:</strong> If you only see plain numbers in a grid without any styling, you forgot to import the CSS! This is the #1 issue when using JavaScript instantiation.
          </div>
          <h3>Method 1: Import CSS in JavaScript (Recommended for Bundlers)</h3>
          <div class="code-block"><button class="copy-button">Copy</button><pre>{cb(:css1)}</pre></div>
          <h3>Method 2: Link CSS in HTML (For CDN or Simple Setups)</h3>
          <div class="code-block"><button class="copy-button">Copy</button><pre>{cb(:css2)}</pre></div>
          <h3>Method 3: Import SCSS Source (For Custom Builds)</h3>
          <div class="code-block"><button class="copy-button">Copy</button><pre>{cb(:css3)}</pre></div>
          <h3>Method 4: Programmatic Injection (Alternative)</h3>
          <div class="code-block"><button class="copy-button">Copy</button><pre>{cb(:css4)}</pre></div>
          <div class="info-box">
            <strong>💡 Why is this necessary?</strong><br>
            The web component (<code>&lt;web-daterangepicker&gt;</code>) uses Shadow DOM and injects styles automatically into its isolated scope. The <code>DateRangePicker</code> class doesn't use Shadow DOM - it creates calendar elements in the regular DOM, so it expects global CSS to be loaded separately.
          </div>
        </div>

        <div class="card">
          <h2>1. Basic Single Date Picker</h2>
          <p>Create a simple single-date picker with default options.</p>
          <div class="form-group">
            <label for="input-1">Select a Date</label>
            <input type="text" id="input-1" class="demo-input" placeholder="YYYY-MM-DD" />
            <div id="output-1" class="output-box">No date selected</div>
          </div>
          <div class="code-block"><button class="copy-button">Copy</button><pre>{cb(:ex1)}</pre></div>
        </div>

        <div class="card">
          <h2>2. Date Range Picker with Multiple Months</h2>
          <p>Create a range picker with 2 visible months and custom configuration.</p>
          <div class="form-group">
            <label for="input-2">Select Date Range</label>
            <input type="text" id="input-2" class="demo-input" placeholder="Start Date - End Date" />
            <div id="output-2" class="output-box">No range selected</div>
          </div>
          <div class="code-block"><button class="copy-button">Copy</button><pre>{cb(:ex2)}</pre></div>
        </div>

        <div class="card">
          <h2>3. With Date Restrictions</h2>
          <p>Configure min/max dates, disabled weekends, and specific disabled dates.</p>
          <div class="form-group">
            <label for="input-3">Business Days Only</label>
            <input type="text" id="input-3" class="demo-input" placeholder="YYYY-MM-DD" />
            <small>Weekends disabled, limited to current month</small>
            <div id="output-3" class="output-box">No date selected</div>
          </div>
          <div class="code-block"><button class="copy-button">Copy</button><pre>{cb(:ex3)}</pre></div>
        </div>

        <div class="card">
          <h2>4. Different Date Formats</h2>
          <p>Create pickers with various date format masks.</p>
          <div class="grid">
            <div class="form-group">
              <label for="input-4a">European Format (DD.MM.YYYY)</label>
              <input type="text" id="input-4a" class="demo-input" placeholder="DD.MM.YYYY" />
              <div id="output-4a" class="output-box">No date selected</div>
            </div>
            <div class="form-group">
              <label for="input-4b">US Format (MM/DD/YYYY)</label>
              <input type="text" id="input-4b" class="demo-input" placeholder="MM/DD/YYYY" />
              <div id="output-4b" class="output-box">No date selected</div>
            </div>
          </div>
          <div class="code-block"><button class="copy-button">Copy</button><pre>{cb(:ex4)}</pre></div>
        </div>

        <div class="card">
          <h2>5. Inline Calendar (No Input Field)</h2>
          <p>Create a standalone calendar without an input field.</p>
          <div class="form-group">
            <label>Inline Calendar</label>
            <div id="inline-container"></div>
            <div id="output-5" class="output-box">No date selected</div>
          </div>
          <div class="code-block"><button class="copy-button">Copy</button><pre>{cb(:ex5)}</pre></div>
          <div class="info-box">
            <strong>💡 Tip:</strong> When using <code>positioningMode: 'inline'</code>, pass <code>null</code> as the first argument and specify a <code>container</code> in the options.
          </div>
        </div>

        <div class="card">
          <h2>6. Grid Layout (2×3)</h2>
          <p>Display 6 months in a grid layout for easier navigation.</p>
          <div class="form-group">
            <label for="input-6">Grid Layout Picker</label>
            <input type="text" id="input-6" class="demo-input" placeholder="YYYY-MM-DD" />
            <div id="output-6" class="output-box">No date selected</div>
          </div>
          <div class="code-block"><button class="copy-button">Copy</button><pre>{cb(:ex6)}</pre></div>
        </div>

        <div class="card">
          <h2>7. Dynamic Creation</h2>
          <p>Create pickers on-the-fly based on user actions.</p>
          <button id="add-picker-btn" style="padding: 0.5rem 1rem; background: #3b82f6; color: white; border: none; border-radius: 0.375rem; cursor: pointer; margin-bottom: 1rem;">+ Add Date Picker</button>
          <div id="dynamic-pickers"></div>
          <div class="code-block"><button class="copy-button">Copy</button><pre>{cb(:ex7)}</pre></div>
        </div>

        <div class="card">
          <h2>8. Complete Options Reference</h2>
          <p>All available options you can pass to the DateRangePicker constructor.</p>
          <div class="code-block"><button class="copy-button">Copy</button><pre>{cb(:ref)}</pre></div>
        </div>
      </div>

      <.live_component module={TestAppWeb.Examples.ServerEventsPanel} id="srv-javascript-instantiation" selection_mode="range" />
    </.example_page>
    """
  end

  defp cb(:css1),
    do: ~S"""
    // When using a bundler (Webpack, Vite, Rollup, etc.)
    import { DateRangePicker } from '@keenmate/web-daterangepicker';
    import '@keenmate/web-daterangepicker/dist/style.css';

    const picker = new DateRangePicker(inputElement, options);
    """

  defp cb(:css2),
    do: ~S"""
    <!-- In your HTML <head> -->
    <link rel="stylesheet" href="./node_modules/@keenmate/web-daterangepicker/dist/style.css">

    <script type="module">
      import { DateRangePicker } from '@keenmate/web-daterangepicker';
      const picker = new DateRangePicker(inputElement, options);
    </script>
    """

  defp cb(:css3),
    do: ~S"""
    // If you want to customize variables or build from source
    import { DateRangePicker } from '@keenmate/web-daterangepicker';
    import '@keenmate/web-daterangepicker/src/css/main.css';

    const picker = new DateRangePicker(inputElement, options);
    """

  defp cb(:css4),
    do: ~S"""
    // Inject styles programmatically (no CSS import needed!)
    import { DateRangePicker } from '@keenmate/web-daterangepicker';

    DateRangePicker.injectGlobalStyles();

    const picker = new DateRangePicker(inputElement, options);
    """

  defp cb(:ex1),
    do: ~S"""
    import { DateRangePicker } from '@keenmate/web-daterangepicker';

    const inputElement = document.getElementById('input-1');

    const picker = new DateRangePicker(inputElement, {
      selectionMode: 'single',
      dateFormatMask: 'YYYY-MM-DD',
      onSelect: (date) => {
        // Single mode: date is a Date object directly
        document.getElementById('output-1').textContent = `Selected: ${inputElement.value}`;
      }
    });
    """

  defp cb(:ex2),
    do: ~S"""
    import { DateRangePicker } from '@keenmate/web-daterangepicker';

    const picker = new DateRangePicker(document.getElementById('input-2'), {
      selectionMode: 'range',
      visibleMonthsCount: 2,
      monthLayout: 'horizontal',
      dateFormatMask: 'YYYY-MM-DD',
      onSelect: (detail) => {
        const { start, end } = detail; // range mode: { start, end }
        const nights = Math.floor((end - start) / (1000 * 60 * 60 * 24));
        document.getElementById('output-2').innerHTML =
          `Start: ${start.toLocaleDateString()}<br>End: ${end.toLocaleDateString()}<br>Nights: ${nights}`;
      }
    });
    """

  defp cb(:ex3),
    do: ~S"""
    import { DateRangePicker } from '@keenmate/web-daterangepicker';

    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    const picker = new DateRangePicker(document.getElementById('input-3'), {
      selectionMode: 'single',
      dateFormatMask: 'YYYY-MM-DD',
      minDate: firstDay,
      maxDate: lastDay,
      disabledWeekdays: [0, 6], // Disable Sunday (0) and Saturday (6)
      onSelect: (detail) => {
        document.getElementById('output-3').textContent = `Selected business day: ${detail.formattedValue}`;
      }
    });
    """

  defp cb(:ex4),
    do: ~S"""
    // European format
    const pickerEU = new DateRangePicker(document.getElementById('input-4a'), {
      selectionMode: 'single',
      dateFormatMask: 'DD.MM.YYYY',
      onSelect: (detail) => {
        document.getElementById('output-4a').textContent = `Selected: ${detail.formattedValue}`;
      }
    });

    // US format
    const pickerUS = new DateRangePicker(document.getElementById('input-4b'), {
      selectionMode: 'single',
      dateFormatMask: 'MM/DD/YYYY',
      onSelect: (detail) => {
        document.getElementById('output-4b').textContent = `Selected: ${detail.formattedValue}`;
      }
    });
    """

  defp cb(:ex5),
    do: ~S"""
    import { DateRangePicker } from '@keenmate/web-daterangepicker';

    // For inline mode, pass null as the input element
    const picker = new DateRangePicker(null, {
      selectionMode: 'single',
      positioningMode: 'inline',
      container: document.getElementById('inline-container'),
      onSelect: (date) => {
        document.getElementById('output-5').textContent = `Selected: ${date.toLocaleDateString()}`;
      }
    });
    """

  defp cb(:ex6),
    do: ~S"""
    import { DateRangePicker } from '@keenmate/web-daterangepicker';

    const picker = new DateRangePicker(document.getElementById('input-6'), {
      selectionMode: 'single',
      visibleMonthsCount: 6,
      monthLayout: 'grid',
      gridRows: 2,
      gridColumns: 3,
      dateFormatMask: 'YYYY-MM-DD',
      onSelect: (detail) => {
        document.getElementById('output-6').textContent = `Selected: ${detail.formattedValue}`;
      }
    });
    """

  defp cb(:ex7),
    do: ~S"""
    import { DateRangePicker } from '@keenmate/web-daterangepicker';

    let pickerCount = 0;

    document.getElementById('add-picker-btn').addEventListener('click', () => {
      pickerCount++;
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'demo-input';
      input.placeholder = 'YYYY-MM-DD';
      // ... append label + input + output to the page ...

      const picker = new DateRangePicker(input, {
        selectionMode: 'single',
        dateFormatMask: 'YYYY-MM-DD',
        onSelect: (detail) => { output.textContent = `Selected: ${detail.formattedValue}`; }
      });
    });
    """

  defp cb(:ref),
    do: ~S"""
    import { DateRangePicker } from '@keenmate/web-daterangepicker';

    const picker = new DateRangePicker(inputElement, {
      // Selection
      selectionMode: 'single' | 'range',               // Default: 'single'

      // Display
      visibleMonthsCount: 2,                           // Default: 1 for single, 2 for range
      monthLayout: 'horizontal' | 'grid',              // Default: 'horizontal'
      gridRows: 2, gridColumns: 3,                     // Required if monthLayout is 'grid'

      // Format
      dateFormatMask: 'YYYY-MM-DD',
      displayFormatMask: 'dd/mm/yyyy',

      // Positioning
      positioningMode: 'floating' | 'inline',
      calendarPlacement: 'bottom-start',
      container: document.body,

      // Trigger
      calendarOpenTrigger: 'focus' | 'typing' | 'manual',

      // Date Restrictions
      minDate: new Date('2025-01-01'),
      maxDate: new Date('2025-12-31'),
      disabledWeekdays: [0, 6],
      disabledDates: [new Date('2025-12-25')],
      disabledDatesHandling: 'allow' | 'block' | 'split' | 'individual',

      // Internationalization
      locale: 'en' | 'de' | 'fr' | 'es' | 'auto',
      weekStartDay: 0 | 1 | 'auto',
      customStrings: { today: 'Today', clear: 'Clear', apply: 'Apply' },
      monthNames: ['Jan', 'Feb', '...'],

      // Callbacks
      onSelect: (detail) => console.log('Selected:', detail),
      beforeDateSelectCallback: async (selection) => ({ action: 'accept' }),
      formatSummaryCallback: (data) => `${data.nights} nights selected`,
      getDateMetadataCallback: (date) => ({ badgeText: '!', badgeClass: 'custom' }),
      renderDayCallback: (date, metadata) => `<div>${date.getDate()}</div>`
    });
    """
end
