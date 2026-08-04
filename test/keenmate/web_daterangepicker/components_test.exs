defmodule Keenmate.WebDaterangepicker.ComponentsTest do
  use ExUnit.Case, async: true

  import Phoenix.LiveViewTest
  alias Keenmate.WebDaterangepicker.Components

  defp markup(assigns), do: render_component(&Components.web_daterangepicker/1, assigns)

  test "renders the custom element with kebab-cased attributes" do
    html = markup(id: "stay", selection_mode: "range", visible_months_count: 2)
    assert html =~ ~s(<web-daterangepicker)
    assert html =~ ~s(id="stay")
    assert html =~ ~s(selection-mode="range")
    assert html =~ ~s(visible-months-count="2")
  end

  test "emits phx-update=ignore and data-ready when :id is set" do
    html = markup(id: "stay")
    assert html =~ ~s(phx-update="ignore")
    assert html =~ ~s(data-ready)
  end

  test "hook={true} resolves to the bundled hook name" do
    html = markup(id: "stay", hook: true)
    assert html =~ ~s(phx-hook="KeenWebDaterangepickerHook")
  end

  test "a string hook is used verbatim" do
    html = markup(id: "stay", hook: "MyHook")
    assert html =~ ~s(phx-hook="MyHook")
  end

  test "no hook renders no phx-hook attribute" do
    refute markup(id: "stay") =~ "phx-hook"
  end

  test "renders the value on the custom element (initial display)" do
    html = markup(id: "d", value: "2026-04-30")
    assert html =~ ~s(<web-daterangepicker)
    assert html =~ ~s(value="2026-04-30")
  end

  test "omits value when nil" do
    refute markup(id: "d") =~ "value="
  end

  test "renders :name on the element (form-associated; no wrapper hidden input)" do
    html = markup(id: "stay", name: "booking[stay]", value: "2026-04-30")
    # name goes on the custom element itself — it's form-associated and submits its
    # own value; the wrapper no longer renders a separate hidden <input>.
    assert html =~ ~r/<web-daterangepicker[^>]*\bname="booking\[stay\]"/
    assert html =~ ~s(value="2026-04-30")
    refute html =~ ~s(type="hidden")
    refute html =~ ~s(data-drp-hidden-for)
  end

  test "omits name when not set" do
    refute markup(id: "stay") =~ "name="
  end

  test "value_format renders as the native value-format attribute" do
    assert markup(id: "d", value_format: "array") =~ ~s(value-format="array")
    refute markup(id: "d") =~ "value-format="
  end

  test "readonly is a presence-based boolean attribute" do
    # true -> bare attribute (never readonly="true"/"false", which upstream would treat as locked)
    html = markup(id: "d", readonly: true)
    assert html =~ ~r/<web-daterangepicker[^>]*\breadonly\b/
    refute html =~ ~s(readonly="true")

    # false / nil -> omitted entirely (so it doesn't lock)
    refute markup(id: "d", readonly: false) =~ "readonly"
    refute markup(id: "d") =~ "readonly"
  end

  test "month_names / weekday_names render as native pipe-delimited attributes (no hook needed)" do
    html = markup(id: "d", month_names: ~w(Leden Únor), weekday_names: ~w(Ne Po Út))
    assert html =~ ~s(month-names="Leden|Únor")
    assert html =~ ~s(weekday-names="Ne|Po|Út")
    refute html =~ "data-month-names"
  end

  test "special_dates round-trips into data-special-dates JSON" do
    html = markup(id: "s", hook: true, special_dates: [%{date: "2026-12-25", badge_text: "X"}])
    assert html =~ "data-special-dates"
    assert html =~ "2026-12-25"
  end
end
