defmodule TestAppWeb.Examples.ColocatedHooksLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components
  import TestAppWeb.Examples.SharedComponents

  # Demonstrates LiveView 1.1+ COLOCATED HOOKS — the client-side callback JS lives right
  # here in the .ex, inside a `<script :type={Phoenix.LiveView.ColocatedHook} runtime>`
  # block, instead of in priv/static/assets/demos.js. The wrapper doesn't wrap callbacks
  # (functions can't cross to the server), but colocation keeps the hook next to the markup.
  #
  # We use the `runtime` variant because test_app has NO bundler — it serves hand-authored
  # ESM via an importmap (see the root layout / app.js). Extracted colocated hooks need a
  # bundler to import the generated `phoenix-colocated/<app>` manifest; runtime hooks instead
  # compile to an inline `<script>` that registers a `window["phx_hook_<name>"]` global the
  # LiveView client picks up — no bundler, no app.js change. In a bundled app (esbuild), drop
  # `runtime` and `export default {…}` instead; see ai/cookbook.txt recipe 13.

  def mount(_params, _session, socket) do
    {:ok, assign(socket, page_title: "Colocated Hooks — keen_web_daterangepicker")}
  end

  def render(assigns) do
    ~H"""
    <.example_page
      icon="🧩"
      title="Colocated Hooks"
      subtitle="Keep the callback JS next to the markup — no demos.js, no bundler"
    >
      <.note title="What this shows">
        The wrapper is declarative and doesn't wrap JS callbacks (a callback is a function; it
        can't be a HEEx attr or be pushed from the server). So dynamic per-day rendering —
        <code>getDateMetadataCallback</code>, <code>customStylesCallback</code>, … — is a
        client-side <code>phx-hook</code> concern. Every other example wires those in
        <code>priv/static/assets/demos.js</code>. This page instead uses a
        <strong>colocated hook</strong> (LiveView 1.1+): the hook JS lives inline in this
        <code>colocated_hooks_live.ex</code>, right under the picker it drives.
      </.note>

      <.note variant="warning" title="runtime vs extracted">
        test_app has <strong>no bundler</strong> — it serves hand-authored ESM through an
        importmap. So this demo uses the <code>runtime</code> variant: the
        <code>&lt;script :type=&#123;ColocatedHook&#125; runtime&gt;</code> compiles to an inline
        <code>&lt;script&gt;</code> that registers a <code>window["phx_hook_…"]</code> global —
        the LiveView client discovers it with no bundler and no <code>app.js</code> change.
        In a normal esbuild app you drop <code>runtime</code>, write
        <code>export default &#123;…&#125;</code>, and import the generated
        <code>phoenix-colocated/&lt;app&gt;</code> manifest into your <code>LiveSocket</code> hooks.
      </.note>

      <.card title="Dynamic pricing badges — hook JS colocated in this .ex">
        <p>
          Weekends are $220 (red), weekdays $150 (green). The badge value comes from
          <code>getDateMetadataCallback</code>; the color comes from the class it assigns plus the
          CSS that <code>customStylesCallback</code> injects into the picker's shadow DOM. Both are
          set by the <code>.PriceBadges</code> hook defined at the bottom of this template — the
          picker keeps <code>hook=&#123;true&#125;</code> for its own events, and the colocated hook
          rides on a parent element (one <code>phx-hook</code> per element).
        </p>

        <div id="colocated-pricing-cb" phx-hook=".PriceBadges">
          <.web_daterangepicker
            id="colocated-pricing"
            hook={true}
            selection_mode="range"
            visible_months_count={2}
            initial_date="2026-06-15"
            positioning_mode="inline"
          />
        </div>

        <.note variant="warning" title="Why the badges appear a beat late">
          The inline calendar paints as soon as the custom element upgrades (right after the JS
          loads). The callback only attaches once the LiveSocket connects and this hook's
          <code>mounted()</code> runs — so the badges pop in a moment after the grid is already on
          screen. That's inherent to attaching callbacks from a <em>client hook</em>, not a cost of
          colocation: a bundled <code>demos.js</code> hook would flash identically. The popup pickers
          on <a href="/examples/badges-tooltips">Badges &amp; Tooltips</a> hide it because their
          calendar isn't rendered until you open it (callbacks already set by then).
        </.note>

        <p>
          Below is the hook itself — the <em>actual</em> code this page runs, colocated in
          <code>colocated_hooks_live.ex</code> (not fetched from <code>demos.js</code>):
        </p>
        <.code_block lang="heex">{cb(:hook)}</.code_block>
        <.tip>
          Same logic, different home: compare with <code>priv/static/assets/demos.js</code>, which
          drives the <a href="/examples/badges-tooltips">Badges &amp; Tooltips</a> page.
        </.tip>
      </.card>

      <.live_component
        module={TestAppWeb.Examples.ServerEventsPanel}
        id="srv-colocated"
        selection_mode="range"
      />

      <script :type={Phoenix.LiveView.ColocatedHook} name=".PriceBadges" runtime>
        {
          mounted() {
            const el = this.el.querySelector("web-daterangepicker");
            if (!el) return;
            customElements.whenDefined("web-daterangepicker").then(() => {
              // (A) badge CONTENT + CLASS per day — v2.0.0 signature: one context object.
              el.getDateMetadataCallback = ({ date }) => {
                const weekend = date.getDay() === 0 || date.getDay() === 6;
                const price = weekend ? 220 : 150;
                const tier = price >= 200 ? "price-high" : "price-low";
                return {
                  badgeText: "$" + price,
                  badgeClass: "badge-number " + tier,
                  badgeTooltip: "Nightly rate: $" + price,
                };
              };
              // (B) shadow-DOM element — page CSS can't reach its day cells, so inject the
              //     class styles through customStylesCallback:
              el.customStylesCallback = () =>
                ".drp__badge-cell.price-high { background:#fee2e2; color:#991b1b; font-weight:600; }" +
                ".drp__badge-cell.price-low  { background:#d1fae5; color:#065f46; font-weight:600; }";
            });
          }
        }
      </script>
    </.example_page>
    """
  end

  # Displayed source (raw text, kept out of the template so its braces don't collide with HEEx
  # interpolation). Mirrors the real markup + colocated hook this page runs, above.
  defp cb(:hook),
    do: ~S"""
    <%!-- in your LiveView render/1 — hook rides on a PARENT element, picker keeps hook={true} --%>
    <div id="pricing-cb" phx-hook=".PriceBadges">
      <.web_daterangepicker id="colocated-pricing" hook={true}
        selection_mode="range" visible_months_count={2} positioning_mode="inline" />
    </div>

    <%!-- runtime variant (no bundler): the body EVALUATES TO the hook object (no `export default`).
         It compiles to an inline <script> that registers a window global the LV client discovers. --%>
    <script :type={Phoenix.LiveView.ColocatedHook} name=".PriceBadges" runtime>
      {
        mounted() {
          const el = this.el.querySelector("web-daterangepicker");
          customElements.whenDefined("web-daterangepicker").then(() => {
            el.getDateMetadataCallback = ({ date }) => {           // ONE v2.0.0 context object
              const price = (date.getDay() === 0 || date.getDay() === 6) ? 220 : 150;
              const tier = price >= 200 ? "price-high" : "price-low";
              return { badgeText: "$" + price, badgeClass: "badge-number " + tier };
            };
            el.customStylesCallback = () =>                        // inject shadow-DOM CSS
              ".drp__badge-cell.price-high{background:#fee2e2;color:#991b1b}" +
              ".drp__badge-cell.price-low{background:#d1fae5;color:#065f46}";
          });
        }
      }
    </script>

    # esbuild app instead? drop `runtime`, use `export default { … }`, and
    #   import { hooks } from "phoenix-colocated/my_app"   into your LiveSocket hooks.
    """
end
