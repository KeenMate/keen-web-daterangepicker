defmodule Keenmate.WebDaterangepicker.AttributeHelpersTest do
  use ExUnit.Case, async: true

  alias Keenmate.WebDaterangepicker.AttributeHelpers

  defp attrs(map) do
    base = %{id: nil, name: nil, value: nil, field: nil, hook: nil, class: nil, style: nil, rest: %{}}
    AttributeHelpers.to_html_attributes(Map.merge(base, map))
  end

  test "drops nil-valued attributes" do
    result = attrs(%{selection_mode: "range", placeholder: nil})
    assert result == %{"selection-mode" => "range"}
  end

  test "renders booleans as explicit true/false strings" do
    result = attrs(%{disabled: false, is_summary_shown: true})
    assert result["disabled"] == "false"
    assert result["is-summary-shown"] == "true"
  end

  test "kebab-cases snake_case keys" do
    result = attrs(%{visible_months_count: 2, calendar_open_trigger: "focus"})
    assert result["visible-months-count"] == "2"
    assert result["calendar-open-trigger"] == "focus"
  end

  test "joins list-valued disabled_weekdays / disabled_dates into comma strings" do
    result = attrs(%{disabled_weekdays: [0, 6], disabled_dates: ["2026-12-25", "2026-01-01"]})
    assert result["disabled-weekdays"] == "0,6"
    assert result["disabled-dates"] == "2026-12-25,2026-01-01"
  end

  test "passes through a comma string for disabled_dates unchanged" do
    assert attrs(%{disabled_dates: "2026-12-25,2026-01-01"})["disabled-dates"] ==
             "2026-12-25,2026-01-01"
  end

  test "encodes special_dates as JSON in data-special-dates" do
    result = attrs(%{special_dates: [%{date: "2026-12-25", badge_text: "X"}]})
    assert result["data-special-dates"] == ~s([{"date":"2026-12-25","badge_text":"X"}])
  end

  test "encodes custom_strings as a JSON data attribute" do
    result = attrs(%{custom_strings: %{today: "Dnes"}})
    assert result["data-custom-strings"] == ~s({"today":"Dnes"})
  end

  test "joins list-valued month_names / weekday_names into native pipe-delimited attributes" do
    result = attrs(%{month_names: ~w(leden únor), weekday_names: ~w(ne po út)})
    assert result["month-names"] == "leden|únor"
    assert result["weekday-names"] == "ne|po|út"
    # not the old JSON data-attribute path
    refute Map.has_key?(result, "data-month-names")
  end

  test "passes through a pre-joined month_names / weekday_names string unchanged" do
    result = attrs(%{month_names: "leden|únor", weekday_names: "ne|po"})
    assert result["month-names"] == "leden|únor"
    assert result["weekday-names"] == "ne|po"
  end

  test "does not leak passthrough or bookkeeping keys" do
    result = attrs(%{id: "x", name: "n", value: "v", class: "c", __changed__: %{}})
    refute Map.has_key?(result, "id")
    refute Map.has_key?(result, "name")
    refute Map.has_key?(result, "class")
    refute Map.has_key?(result, "__changed__")
  end
end
