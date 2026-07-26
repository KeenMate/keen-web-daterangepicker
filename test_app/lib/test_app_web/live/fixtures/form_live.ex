defmodule TestAppWeb.Fixtures.FormLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components

  @impl true
  def mount(_params, _session, socket) do
    form = to_form(%{"stay" => ""}, as: "booking")
    prefilled = to_form(%{"stay" => "2026-04-30"}, as: "prefilled")
    {:ok, assign(socket, form: form, prefilled: prefilled, last_params: nil)}
  end

  @impl true
  def render(assigns) do
    ~H"""
    <h1>form integration via Phoenix.HTML.FormField</h1>
    <p>Targeted by <code>e2e/form.spec.ts</code>.</p>

    <div class="fixture">
      <div class="fixture-label">
        field=@form[:stay] — id, name, value come from the FormField; the hook syncs the hidden input
      </div>
      <form id="booking-form" phx-change="validate" phx-submit="save">
        <.web_daterangepicker field={@form[:stay]} hook={true} selection_mode="range" />
        <button type="submit" id="submit-btn">Submit</button>
      </form>
    </div>

    <div class="fixture">
      <div class="fixture-label">field with a pre-set value — the hidden input carries it into the params</div>
      <form id="prefilled-form" phx-change="ignore">
        <.web_daterangepicker id="prefilled" field={@prefilled[:stay]} hook={true} />
      </form>
    </div>

    <div class="fixture">
      <div class="fixture-label">params received by phx-change / phx-submit</div>
      <pre data-testid="form-params">{inspect(@last_params)}</pre>
    </div>
    """
  end

  @impl true
  def handle_event("validate", params, socket) do
    {:noreply, assign(socket, last_params: params)}
  end

  def handle_event("save", params, socket) do
    {:noreply, assign(socket, last_params: {:submitted, params})}
  end

  def handle_event("ignore", _params, socket), do: {:noreply, socket}

  # Ignore hook-forwarded events on this fixture — the hidden input is what e2e
  # asserts against, not the JS events.
  def handle_event("web_daterangepicker:" <> _, _payload, socket), do: {:noreply, socket}
end
