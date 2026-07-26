defmodule TestAppWeb.Router do
  use TestAppWeb, :router

  pipeline :fixtures_browser do
    plug :accepts, ["html"]
    plug :fetch_session
    plug :fetch_live_flash
    plug :put_root_layout, html: {TestAppWeb.Layouts, :root}
    plug :protect_from_forgery
    plug :put_secure_browser_headers
  end

  pipeline :demos_browser do
    plug :accepts, ["html"]
    plug :fetch_session
    plug :fetch_live_flash
    plug :put_root_layout, html: {TestAppWeb.Layouts, :demo_root}
    plug :protect_from_forgery
    plug :put_secure_browser_headers
  end

  scope "/", TestAppWeb do
    pipe_through :demos_browser

    live "/", Examples.IndexLive

    # Order mirrors upstream index.html's registry.
    live "/examples/basic", Examples.BasicLive
    live "/examples/sizes", Examples.SizesLive
    live "/examples/theming", Examples.ThemingLive
    live "/examples/base-variables", Examples.BaseVariablesLive
    live "/examples/badges-tooltips", Examples.BadgesTooltipsLive
    live "/examples/custom-rendering", Examples.CustomRenderingLive
    live "/examples/events", Examples.EventsLive
    live "/examples/api-methods", Examples.ApiMethodsLive
    live "/examples/javascript-instantiation", Examples.JavascriptInstantiationLive
    live "/examples/buttons", Examples.ButtonsLive
    live "/examples/responsive", Examples.ResponsiveLive
    live "/examples/logging", Examples.LoggingLive
    live "/examples/time-picker", Examples.TimePickerLive
    live "/examples/localization", Examples.LocalizationLive
    live "/examples/colocated-hooks", Examples.ColocatedHooksLive
  end

  scope "/test", TestAppWeb do
    pipe_through :fixtures_browser

    live "/selection", Fixtures.SelectionLive
    live "/form", Fixtures.FormLive
    live "/events", Fixtures.EventsLive
    live "/attributes", Fixtures.AttributesLive
    live "/localization", Fixtures.LocalizationLive
  end
end
