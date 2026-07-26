defmodule Keenmate.WebDaterangepicker.FormHelpersTest do
  use ExUnit.Case, async: true

  alias Keenmate.WebDaterangepicker.FormHelpers
  alias Phoenix.HTML.FormField

  defp field(opts \\ []) do
    %FormField{
      id: Keyword.get(opts, :id, "form_stay"),
      name: Keyword.get(opts, :name, "form[stay]"),
      value: Keyword.get(opts, :value, "2026-04-30"),
      errors: [],
      field: :stay,
      form: %Phoenix.HTML.Form{}
    }
  end

  test "fills in id, name, value from a FormField" do
    assigns = %{field: field(), id: nil, name: nil, value: nil}
    result = FormHelpers.assign_from_field(assigns)

    assert result.id == "form_stay"
    assert result.name == "form[stay]"
    assert result.value == "2026-04-30"
    assert result.field == nil
  end

  test "explicit assigns win over the FormField defaults" do
    assigns = %{field: field(), id: "custom", name: "custom_name", value: nil}
    result = FormHelpers.assign_from_field(assigns)

    assert result.id == "custom"
    assert result.name == "custom_name"
    assert result.value == "2026-04-30"
  end

  test "passes assigns through when no field is set" do
    assigns = %{field: nil, id: "x", name: "y", value: nil}
    assert FormHelpers.assign_from_field(assigns) == assigns
  end
end
