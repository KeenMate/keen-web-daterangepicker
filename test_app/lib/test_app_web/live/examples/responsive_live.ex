defmodule TestAppWeb.Examples.ResponsiveLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components
  import TestAppWeb.Examples.SharedComponents

  # Mirrors upstream `examples-responsive.html`. The "Open modal" buttons live in
  # priv/static/assets/demos.js as the `ResponsiveDemo` phx-hook wrapping this page.

  def mount(_params, _session, socket) do
    {:ok, assign(socket, page_title: "Responsive Behavior — keen_web_daterangepicker")}
  end

  def render(assigns) do
    ~H"""
    <style>
      .tier-table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
      .tier-table th, .tier-table td { text-align: left; padding: 0.5rem 0.75rem; border-bottom: 1px solid #e5e7eb; font-size: 0.875rem; }
      .tier-table th { background: #f3f4f6; font-weight: 600; }
      .tier-table code { font-size: 0.85em; }
      .rnote { background: #eff6ff; border-left: 3px solid #3b82f6; padding: 0.75rem 1rem; margin: 1rem 0; border-radius: 0.25rem; font-size: 0.875rem; }
      .rnote strong { color: #1e40af; }
    </style>

    <.example_page
      icon="📱"
      title="Responsive Behavior"
      subtitle="Modal positioning, viewport-tier widths, and auto-engage on small screens"
    >
      <div id="responsive-demo" phx-hook="ResponsiveDemo">
        <div class="card">
          <h2>1. The Problem with Floating Mode on Small Screens</h2>
          <p>Floating mode anchors the calendar popover to its input. For multi-month layouts (<code>visible-months-count="3"</code>, <code>2×3</code> grid, etc.), the calendar can be wider than the viewport itself — users get a horizontal scrollbar, the picker overflows the screen edge, and on mobile it becomes unusable.</p>
          <p>Modal mode renders the calendar as a centered overlay with a backdrop scrim instead. It works at any viewport width, scales the configured layout responsively, and locks body scroll while open.</p>
        </div>

        <div class="card">
          <h2>2. Opting In: <code>positioning-mode="modal"</code></h2>
          <.tip><code>positioning_mode="modal"</code> · open via <code>el.isOpen = true</code></.tip>
          <p>Set the attribute and the picker opens as a centered overlay. Closes via Escape, backdrop click, Apply (range mode), or after a complete selection.</p>
          <div class="grid">
            <div class="form-group">
              <label>Single-month modal</label>
              <.web_daterangepicker id="modal-single" selection_mode="range" positioning_mode="modal" />
              <button data-open="modal-single" style="margin-top: 0.5rem;">Open modal</button>
            </div>
            <div class="form-group">
              <label>Multi-month modal (visible-months-count=3)</label>
              <.web_daterangepicker id="modal-multi" selection_mode="range" positioning_mode="modal" visible_months_count={3} />
              <button data-open="modal-multi" style="margin-top: 0.5rem;">Open modal</button>
            </div>
            <div class="form-group">
              <label>Grid modal (2×3)</label>
              <.web_daterangepicker id="modal-grid" selection_mode="range" positioning_mode="modal" visible_months_count={6} month_layout="grid" grid_rows={2} grid_columns={3} is_unified_navigation_enabled={true} />
              <button data-open="modal-grid" style="margin-top: 0.5rem;">Open modal</button>
            </div>
          </div>
          <div class="code-block"><pre><code>{cb(:optin)}</code></pre></div>
        </div>

        <div class="card">
          <h2>3. Modal Width Tiers</h2>
          <p>The modal's outer width adapts to viewport size, picking from four CSS variables. Breakpoints align with the rest of the codebase (480 / 768 / 1200, same as <code>base.css</code> and the Responsive Sizing demo's <code>--drp-rem</code> scaling).</p>
          <table class="tier-table">
            <thead><tr><th>Tier</th><th>Viewport</th><th>Default</th><th>Variable</th></tr></thead>
            <tbody>
              <tr><td><strong>xs</strong></td><td>≤ 480px</td><td><code>calc(100vw − 2 × gap)</code></td><td><code>--drp-modal-width-xs</code></td></tr>
              <tr><td><strong>sm</strong></td><td>481–768px</td><td><code>calc(100vw − 2 × gap)</code></td><td><code>--drp-modal-width-sm</code></td></tr>
              <tr><td><strong>md</strong></td><td>769–1200px</td><td><code>900px</code></td><td><code>--drp-modal-width-md</code></td></tr>
              <tr><td><strong>lg</strong></td><td>≥ 1201px</td><td><code>1100px</code></td><td><code>--drp-modal-width-lg</code></td></tr>
            </tbody>
          </table>
          <p>Override per-instance via the host element. The breakpoints themselves are hardcoded in <code>modal.css</code> because CSS media queries cannot read CSS variables — only the widths inside each rule are variable-driven.</p>
          <div class="code-block"><pre><code>{cb(:tiers)}</code></pre></div>
        </div>

        <div class="card">
          <h2>4. Progressive Inner-Content Layout</h2>
          <p>Beyond just sizing the outer modal, the inner multi-month layout scales based on the modal's <strong>actual width</strong> via CSS container queries. The visible month count and grid columns adapt without any JS.</p>
          <table class="tier-table">
            <thead><tr><th>Modal width</th><th>Flex layout (single row)</th><th>Grid layout</th></tr></thead>
            <tbody>
              <tr><td>≤ 600px</td><td>1 month visible (siblings hidden)</td><td>1 column (siblings hidden)</td></tr>
              <tr><td>601–900px</td><td>2 months visible</td><td>2 columns, all months visible (wraps to more rows)</td></tr>
              <tr><td>901–1200px</td><td>3 months visible</td><td>up to 3 columns (capped from configured)</td></tr>
              <tr><td>&gt; 1200px</td><td>Configured count</td><td>Configured grid as-is</td></tr>
            </tbody>
          </table>
          <div class="rnote">
            <strong>Why grid keeps all months visible:</strong> a 2×3 configuration is a deliberate layout choice — collapsing it to "show fewer months" would surprise the user. Instead, narrow grid modals just stack the same months into more rows (2×3 → 3×2 at 601–900px, etc.). Only at the very narrow ≤600px tier do we hide siblings, since 6 months stacked vertically would be unusably tall on a phone.
          </div>
          <p>Hidden columns (when present) still update in lockstep through the existing collision-resolve navigation logic — range selection across "more months than are visible" continues to work; the user just navigates time linearly with the visible month's prev/next.</p>
        </div>

        <div class="card">
          <h2>5. Auto-Engage on Small Viewports</h2>
          <.tip><code>mobile_modal_breakpoint="768px"</code> · <code>mobile_modal_min_height="500px"</code></.tip>
          <p>For pickers that should be floating on desktop but modal on phones/tablets, set one or both of these attributes on a <code>positioning-mode="floating"</code> picker:</p>
          <table class="tier-table">
            <thead><tr><th>Attribute</th><th>Triggers modal when</th></tr></thead>
            <tbody>
              <tr><td><code>mobile-modal-breakpoint="640px"</code></td><td>viewport <strong>width</strong> ≤ value</td></tr>
              <tr><td><code>mobile-modal-min-height="500px"</code></td><td>viewport <strong>height</strong> ≤ value</td></tr>
            </tbody>
          </table>
          <p>If both are set, they OR — modal engages when <strong>either</strong> matches, switches back to floating only when <strong>both</strong> are clear. Either attribute alone works on its own.</p>
          <div class="form-group">
            <label>Live demo (resize the window to test)</label>
            <p style="font-size: 0.875rem; color: #6b7280; margin-bottom: 0.5rem;">Floating below 768px wide OR 500px tall → switches to modal. Resize horizontally and vertically.</p>
            <.web_daterangepicker id="modal-auto" selection_mode="range" positioning_mode="floating" mobile_modal_breakpoint="768px" mobile_modal_min_height="500px" visible_months_count={2} />
          </div>
          <div class="code-block"><pre><code>{cb(:auto)}</code></pre></div>
          <div class="rnote">
            <strong>How it works internally:</strong> a <code>matchMedia</code> listener flips the <code>positioning-mode</code> attribute between the configured value (<code>floating</code>) and <code>modal</code> as the viewport crosses the threshold. The reactive attribute path triggers the picker's destroy + re-init cycle, but selection survives because the input value persists across the rebuild and the fresh init re-parses it.
          </div>
        </div>

        <div class="card">
          <h2>6. Modal Behavior Details</h2>
          <ul style="line-height: 1.8;">
            <li><strong>Closes on:</strong> Escape, backdrop click, Apply button (range mode), or completing a selection (when <code>auto-close="selection"</code>, the default).</li>
            <li><strong>Body scroll is locked</strong> while the modal is open. Reference-counted so multiple modal pickers don't fight over <code>document.body.style.overflow</code>.</li>
            <li><strong>Input is <code>blur()</code>-ed</strong> when the modal opens. This suppresses the mobile soft keyboard, which would otherwise overlap the modal. Focus is restored to the input on close.</li>
            <li><strong>Sticky regions inside the modal:</strong> per-month headers stay pinned to the top of the scrolling months area, the action bar (Today/Clear/Apply) stays pinned to the bottom. Days scroll between them; the action bar is always reachable.</li>
            <li><strong><code>shouldCloseOnScroll</code> is a no-op</strong> in modal mode — you're meant to scroll <em>inside</em> the modal, not have it close on you.</li>
          </ul>
        </div>
      </div>

      <.live_component module={TestAppWeb.Examples.ServerEventsPanel} id="srv-responsive" selection_mode="range" />
    </.example_page>
    """
  end

  defp cb(:optin),
    do: ~S"""
    <web-daterangepicker
      selection-mode="range"
      positioning-mode="modal"></web-daterangepicker>

    // Open programmatically
    document.querySelector('#picker').isOpen = true;
    """

  defp cb(:tiers),
    do: ~S"""
    /* Custom widths per tier */
    web-daterangepicker {
      --drp-modal-width-md: 75vw;
      --drp-modal-width-lg: 1300px;
    }

    /* Other modal hooks */
    :root {
      --drp-modal-gap: 16px;                    /* viewport-edge gap */
      --drp-modal-backdrop-bg: rgba(0, 0, 0, 0.45); /* scrim color */
      --drp-modal-transition: 150ms ease-out;   /* fade timing */
      --drp-z-index-modal: 9800;
      --drp-z-index-modal-backdrop: 9700;
    }
    """

  defp cb(:auto),
    do: ~S"""
    <web-daterangepicker
      selection-mode="range"
      positioning-mode="floating"
      mobile-modal-breakpoint="768px"
      mobile-modal-min-height="500px"
      visible-months-count="2"></web-daterangepicker>
    """
end
