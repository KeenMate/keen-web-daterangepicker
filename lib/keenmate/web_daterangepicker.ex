defmodule Keenmate.WebDaterangepicker do
  @moduledoc """
  Phoenix wrapper for the [`@keenmate/web-daterangepicker`](https://github.com/keenmate/web-daterangepicker)
  custom element.

  See `Keenmate.WebDaterangepicker.Components.web_daterangepicker/1` for the component, and the
  README for how to wire up the bundled JS, CSS, and the optional LiveView hook.
  """

  @upstream_version "2.0.0-rc06"

  @typedoc """
  A single lock aspect for `lock/3` / `unlock/3` / `toggle_lock/3`.

    * `:selection` — day clicks, endpoint drag, typed input, Today/Now/Clear, time picker.
    * `:navigation` — month nav (`<`/`>`), keyboard month crossings, the rolling year/month selector.
    * `:actions` — the Apply button and custom / preset action buttons.
    * `:open` — (re)opening the popover (closing stays allowed, so a locked picker is never a keyboard trap).
  """
  @type lock_aspect :: :selection | :navigation | :actions | :open

  @doc """
  The version of `@keenmate/web-daterangepicker` bundled with this release.
  """
  @spec upstream_version() :: String.t()
  def upstream_version, do: @upstream_version

  @doc """
  Absolute on-disk path to a file shipped in `priv/static/`.

  Useful for setup tasks that copy assets into a host application's `assets/` folder.

      Keenmate.WebDaterangepicker.asset_path("daterangepicker.js")
      #=> "/.../keen_web_daterangepicker/priv/static/daterangepicker.js"
  """
  @spec asset_path(String.t()) :: String.t()
  def asset_path(filename) when is_binary(filename) do
    :keen_web_daterangepicker
    |> :code.priv_dir()
    |> to_string()
    |> Path.join(["static/", filename])
  end

  @doc """
  Pushes an update to a mounted `<web-daterangepicker>` from the server.

  This is the sanctioned way to change a picker's value, restrictions, or metadata
  from the LiveView process. The component renders `phx-update="ignore"`, so LV's DOM
  patcher won't propagate attribute changes to it — this helper sends the
  `"web_daterangepicker:update"` event that `KeenWebDaterangepickerHook` listens for
  and applies as JavaScript property assignments on the element.

  Requires the target element to have `hook={true}` (or `hook="KeenWebDaterangepickerHook"`)
  and a matching `id`.

  ## Options

  Each option is applied as the matching JS property on the element. `snake_case`
  keys are converted to `camelCase`, so any documented property works:

    * `:value` — set the input value (a `"YYYY-MM-DD"` string, or a range string).
    * `:min_date` / `:max_date` — restrict the selectable range.
    * `:disabled_dates` — a list of `"YYYY-MM-DD"` strings to disable.
    * `:special_dates` — a list of decorated-date maps (badges, tooltips, day classes).
    * `:disabled` — enable/disable the whole picker.
    * `:selection_mode` — `"single"`, `"range"`, or `"multiple"`.
    * …any other camelCase-able property the component exposes.

  Only the keys you pass are sent, so `push_update(socket, "checkin", value: "2026-04-30")`
  sets the value without touching restrictions, and
  `push_update(socket, "checkin", disabled_dates: booked)` swaps the disabled dates
  while leaving the current selection alone.

  ## Examples

      # Cascade: check-in changed, push a new minimum for the check-out picker
      def handle_event("web_daterangepicker:change", %{"id" => "checkin", "value" => v}, socket) do
        {:noreply, Keenmate.WebDaterangepicker.push_update(socket, "checkout", min_date: v)}
      end

      # Server-authoritative availability
      Keenmate.WebDaterangepicker.push_update(socket, "stay", disabled_dates: booked_dates(listing))
  """
  @spec push_update(Phoenix.LiveView.Socket.t(), String.t(), keyword()) ::
          Phoenix.LiveView.Socket.t()
  def push_update(socket, id, opts \\ []) when is_binary(id) and is_list(opts) do
    patch = Map.new(opts, fn {key, value} -> {snake_to_camel(key), value} end)

    Phoenix.LiveView.push_event(socket, "web_daterangepicker:update", %{id: id, patch: patch})
  end

  @doc """
  Calls an imperative method on a mounted `<web-daterangepicker>` from the server.

  This drives the **feedback API** upstream added in v2.0.0 — the message, summary,
  and loader blocks — from the LiveView process. The higher-level helpers below
  (`show_message/4`, `show_summary/3`, `show_loader/3`, …) are thin wrappers over this
  and are usually what you want; reach for `push_call/4` directly only for a method
  they don't cover.

  Sends the `"web_daterangepicker:call"` event that `KeenWebDaterangepickerHook` listens
  for; it applies `args` as the method's arguments (`el[method](...args)`). Requires the
  target to have `hook={true}` and a matching `id`. Returns the socket (pipe-friendly).

      push_call(socket, "cal", "showLoader", ["summary"])
  """
  @spec push_call(Phoenix.LiveView.Socket.t(), String.t(), String.t(), list()) ::
          Phoenix.LiveView.Socket.t()
  def push_call(socket, id, method, args \\ [])
      when is_binary(id) and is_binary(method) and is_list(args) do
    Phoenix.LiveView.push_event(socket, "web_daterangepicker:call", %{
      id: id,
      method: method,
      args: args
    })
  end

  @doc """
  Pins custom HTML in the picker's **message** block (upstream `showMessage`).

  Survives re-renders (including hover preview) until dismissed. Options:

    * `:type` — a style hint (`"info"`, `"success"`, `"warning"`, `"error"`).
    * `:auto_hide` — milliseconds after which the message clears itself.

  The content is HTML — sanitize any user-generated input before passing it.

      show_message(socket, "cal", "<strong>Saved!</strong>", type: "success", auto_hide: 3000)
  """
  @spec show_message(Phoenix.LiveView.Socket.t(), String.t(), String.t(), keyword()) ::
          Phoenix.LiveView.Socket.t()
  def show_message(socket, id, content, opts \\ []) when is_binary(content) do
    push_call(socket, id, "showMessage", [
      content,
      Keyword.get(opts, :type),
      Keyword.get(opts, :auto_hide)
    ])
  end

  @doc "Clears the message block (upstream `hideMessage`). See `show_message/4`."
  @spec hide_message(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def hide_message(socket, id), do: push_call(socket, id, "hideMessage")

  @doc """
  Toggles the message block (upstream `toggleMessage`).

  Called with no `content`, it flips the current message off/on. Called with `content`
  (and optional `:type` / `:auto_hide`, as in `show_message/4`), it shows that message if
  hidden and hides it if already showing.

      toggle_message(socket, "cal")
      toggle_message(socket, "cal", "<b>Details</b>", type: "info")
  """
  @spec toggle_message(Phoenix.LiveView.Socket.t(), String.t(), String.t() | nil, keyword()) ::
          Phoenix.LiveView.Socket.t()
  def toggle_message(socket, id, content \\ nil, opts \\ [])
      when is_nil(content) or is_binary(content) do
    # Match upstream toggleMessage(content?, type?, autoHide?): trim trailing nils so a bare
    # toggle_message/2 sends no args (toggles the current message) rather than toggleMessage(null).
    args =
      [content, Keyword.get(opts, :type), Keyword.get(opts, :auto_hide)]
      |> Enum.reverse()
      |> Enum.drop_while(&is_nil/1)
      |> Enum.reverse()

    push_call(socket, id, "toggleMessage", args)
  end

  @doc """
  Pins custom HTML in the range **summary** block (upstream `showSummary`).

  Survives re-renders until the next selection change or `hide_summary/2`. Handy for
  "show a loader in the summary, then the computed price once it arrives".
  """
  @spec show_summary(Phoenix.LiveView.Socket.t(), String.t(), String.t()) ::
          Phoenix.LiveView.Socket.t()
  def show_summary(socket, id, content) when is_binary(content),
    do: push_call(socket, id, "showSummary", [content])

  @doc "Drops a pinned summary override and re-derives it (upstream `hideSummary`)."
  @spec hide_summary(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def hide_summary(socket, id), do: push_call(socket, id, "hideSummary")

  @doc "Re-runs summary derivation now (upstream `refreshSummary`) — for async data that arrives after open."
  @spec refresh_summary(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def refresh_summary(socket, id), do: push_call(socket, id, "refreshSummary")

  @doc """
  Shows a loader/spinner (upstream `showLoader`).

  `target` picks where it mounts: `:calendar` (default, a full overlay), `:message`, or
  `:summary` (an in-block spinner). Pair `:summary` with `show_summary/3` to render a
  spinner while a price loads, then swap in the value.

      socket |> show_loader("cal", :summary) |> ...
  """
  @spec show_loader(Phoenix.LiveView.Socket.t(), String.t(), :calendar | :message | :summary) ::
          Phoenix.LiveView.Socket.t()
  def show_loader(socket, id, target \\ :calendar),
    do: push_call(socket, id, "showLoader", [to_string(target)])

  @doc "Hides a loader (upstream `hideLoader`). `target` as in `show_loader/3`."
  @spec hide_loader(Phoenix.LiveView.Socket.t(), String.t(), :calendar | :message | :summary) ::
          Phoenix.LiveView.Socket.t()
  def hide_loader(socket, id, target \\ :calendar),
    do: push_call(socket, id, "hideLoader", [to_string(target)])

  @doc "Toggles a loader (upstream `toggleLoader`). `target` as in `show_loader/3`."
  @spec toggle_loader(Phoenix.LiveView.Socket.t(), String.t(), :calendar | :message | :summary) ::
          Phoenix.LiveView.Socket.t()
  def toggle_loader(socket, id, target \\ :calendar),
    do: push_call(socket, id, "toggleLoader", [to_string(target)])

  @doc """
  Freezes user interaction on the picker (upstream `lock`, new in v2.0.0-rc02).

  Unlike `disabled` — which greys the input out and, for an inline picker, does nothing
  (there's no `<input>` to disable) — `lock` keeps the value readable and the programmatic
  API (`push_update/3`, `clearSelection`, …) live while blocking the *end user*. The
  motivating case: a user picks a range, a button calls the server, and on success you lock
  the picker so the confirmed range can't be changed.

  Call with no `aspects` to lock everything (a full read-only lock); pass a single
  `t:lock_aspect/0` or a list to freeze only part of it. Partial locks compose —
  `lock(socket, "stay", [:selection, :actions])` freezes the range and the buttons while
  leaving `<`/`>` month browsing live. Requires `hook={true}` and a matching `id`.

  For a declarative full lock at render time, use the `readonly` attribute on
  `Keenmate.WebDaterangepicker.Components.web_daterangepicker/1` instead.

      # After a confirmed booking: freeze the selection but let the user still browse months
      socket |> lock("stay", :selection)

      # Full read-only lock
      socket |> lock("stay")
  """
  @spec lock(Phoenix.LiveView.Socket.t(), String.t(), lock_aspect() | [lock_aspect()] | nil) ::
          Phoenix.LiveView.Socket.t()
  def lock(socket, id, aspects \\ nil), do: push_call(socket, id, "lock", lock_args(aspects))

  @doc "Releases the given lock aspect(s), or the whole lock when called with no `aspects` (upstream `unlock`). See `lock/3`."
  @spec unlock(Phoenix.LiveView.Socket.t(), String.t(), lock_aspect() | [lock_aspect()] | nil) ::
          Phoenix.LiveView.Socket.t()
  def unlock(socket, id, aspects \\ nil), do: push_call(socket, id, "unlock", lock_args(aspects))

  @doc "Toggles the given lock aspect(s), or the whole lock when called with no `aspects` (upstream `toggleLock`). See `lock/3`."
  @spec toggle_lock(Phoenix.LiveView.Socket.t(), String.t(), lock_aspect() | [lock_aspect()] | nil) ::
          Phoenix.LiveView.Socket.t()
  def toggle_lock(socket, id, aspects \\ nil),
    do: push_call(socket, id, "toggleLock", lock_args(aspects))

  # Normalize the aspects argument into the JS method's argument list:
  #   nil              -> []                         (lock/unlock/toggleLock with no arg = all aspects)
  #   :selection       -> ["selection"]             (single aspect)
  #   [:selection, …]  -> [["selection", …]]        (aspect array as one argument)
  defp lock_args(nil), do: []
  defp lock_args(aspect) when is_atom(aspect), do: [Atom.to_string(aspect)]
  defp lock_args(aspects) when is_list(aspects), do: [Enum.map(aspects, &to_string/1)]

  defp snake_to_camel(key) when is_atom(key), do: snake_to_camel(Atom.to_string(key))

  defp snake_to_camel(key) when is_binary(key) do
    [head | rest] = String.split(key, "_")
    Enum.join([head | Enum.map(rest, &String.capitalize/1)])
  end
end
