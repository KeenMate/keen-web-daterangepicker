defmodule Keenmate.WebDaterangepicker.AttributeHelpers do
  @moduledoc """
  Converts the `Components.web_daterangepicker/1` assigns into a map of HTML attributes
  shaped the way `<web-daterangepicker>` expects them.
  """

  # Assigns handled directly in the template (rendered as their own HTML attributes)
  # or applied via the hook, and so must NOT be re-emitted here as element attributes.
  # `readonly` is rendered in the template as a presence-based boolean attribute — upstream
  # treats any non-null value as "locked", so emitting `readonly="false"` would wrongly lock.
  @passthrough_keys ~w(
    id name value field hook class style readonly special_dates custom_strings
    rest inner_block __changed__ attributes
  )a

  # Attributes whose upstream parser reads a comma-separated string, but which are
  # ergonomic to pass as an Elixir list (e.g. `disabled_weekdays={[0, 6]}`).
  @comma_list_keys ~w(disabled_weekdays disabled_dates)a

  # Name-override attributes upstream reads as a pipe-delimited string (`month-names`,
  # `weekday-names`, since v2.0.0-rc03), but which are ergonomic to pass as an Elixir list
  # (e.g. `month_names={~w(Leden Únor …)}`). A string is passed through verbatim.
  @pipe_list_keys ~w(month_names weekday_names)a

  @doc """
  Builds the map of HTML attributes for the underlying `<web-daterangepicker>` element.

  * Drops keys whose value is `nil`.
  * Renames `snake_case` keys to `kebab-case`.
  * Renders booleans as explicit `"true"` / `"false"` strings (upstream expects
    `disabled="false"`, not a missing attribute).
  * Joins list-valued restriction attributes (`disabled_weekdays`, `disabled_dates`)
    into the comma-separated string the upstream attribute parser reads.
  * Encodes `special_dates` into `data-special-dates` as JSON — it's a property-only
    input upstream, so the hook reads that data attribute and assigns `el.specialDates`.
  """
  @spec to_html_attributes(map()) :: map()
  def to_html_attributes(assigns) when is_map(assigns) do
    assigns
    |> Map.drop(@passthrough_keys)
    |> Enum.reject(&internal_key?/1)
    |> Enum.reduce(%{}, fn {key, value}, acc -> put_attribute(acc, key, value) end)
    |> maybe_put_json(assigns, :special_dates, "data-special-dates")
    |> maybe_put_json(assigns, :custom_strings, "data-custom-strings")
  end

  # Phoenix.Component injects bookkeeping atoms like :__given__, :__changed__ into
  # the assigns map. They must never reach the rendered element.
  defp internal_key?({key, _}) when is_atom(key) do
    key |> Atom.to_string() |> String.starts_with?("__")
  end

  defp internal_key?(_), do: false

  defp put_attribute(acc, _key, nil), do: acc

  defp put_attribute(acc, key, value) when key in @comma_list_keys and is_list(value) do
    Map.put(acc, snake_to_kebab(key), Enum.map_join(value, ",", &to_string/1))
  end

  defp put_attribute(acc, key, value) when key in @pipe_list_keys and is_list(value) do
    Map.put(acc, snake_to_kebab(key), Enum.map_join(value, "|", &to_string/1))
  end

  defp put_attribute(acc, key, value) do
    Map.put(acc, snake_to_kebab(key), encode_value(value))
  end

  defp encode_value(true), do: "true"
  defp encode_value(false), do: "false"
  defp encode_value(value) when is_atom(value), do: Atom.to_string(value)
  defp encode_value(value) when is_integer(value) or is_float(value), do: to_string(value)
  defp encode_value(value) when is_binary(value), do: value
  defp encode_value(value), do: Jason.encode!(value)

  defp snake_to_kebab(key) when is_atom(key) do
    key |> Atom.to_string() |> String.replace("_", "-")
  end

  defp snake_to_kebab(key) when is_binary(key), do: String.replace(key, "_", "-")

  # Property-only inputs (objects/maps, with no scalar attribute upstream reads) are
  # shipped as JSON `data-*` blobs; `KeenWebDaterangepickerHook` reads them on mount and
  # assigns the matching property (`specialDates`, `customStrings`). They therefore require
  # the hook — a picker with these but no `hook` never applies them. (`month_names` /
  # `weekday_names` are NOT here: since rc03 they're native pipe-delimited attributes.)
  defp maybe_put_json(attrs, assigns, key, data_attr) do
    case Map.get(assigns, key) do
      nil -> attrs
      value -> Map.put(attrs, data_attr, Jason.encode!(value))
    end
  end
end
