defmodule TestAppWeb.Layouts do
  use TestAppWeb, :html

  def root(assigns) do
    ~H"""
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="csrf-token" content={get_csrf_token()} />
        <title>{assigns[:page_title] || "keen_web_daterangepicker e2e"}</title>
        {Application.get_env(:live_debugger, :live_debugger_tags)}
        <link rel="stylesheet" href="/keen_web_daterangepicker/daterangepicker.css" />
        <link rel="stylesheet" href="/assets/app.css" />
        <script type="importmap">
          {
            "imports": {
              "phoenix": "/vendor/phoenix/phoenix.mjs",
              "phoenix_live_view": "/vendor/phoenix_live_view/phoenix_live_view.esm.js",
              "keen_web_daterangepicker/hook": "/keen_web_daterangepicker/keen_web_daterangepicker_hook.js",
              "keen_web_daterangepicker": "/keen_web_daterangepicker/daterangepicker.js"
            }
          }
        </script>
        <script type="module" src="/assets/app.js"></script>
      </head>
      <body>
        {@inner_content}
      </body>
    </html>
    """
  end

  def demo_root(assigns) do
    ~H"""
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="csrf-token" content={get_csrf_token()} />
        <title>{assigns[:page_title] || "keen_web_daterangepicker — examples"}</title>
        {Application.get_env(:live_debugger, :live_debugger_tags)}
        <link rel="stylesheet" href="/keen_web_daterangepicker/daterangepicker.css" />
        <link rel="stylesheet" href="/assets/examples-shared.css" />
        <link rel="stylesheet" href="/assets/examples-keen.css" />
        <script type="importmap">
          {
            "imports": {
              "phoenix": "/vendor/phoenix/phoenix.mjs",
              "phoenix_live_view": "/vendor/phoenix_live_view/phoenix_live_view.esm.js",
              "keen_web_daterangepicker/hook": "/keen_web_daterangepicker/keen_web_daterangepicker_hook.js",
              "keen_web_daterangepicker": "/keen_web_daterangepicker/daterangepicker.js"
            }
          }
        </script>
        <script type="module" src="/assets/app.js"></script>
      </head>
      <body>
        {@inner_content}
      </body>
    </html>
    """
  end

  def app(assigns) do
    ~H"""
    <div id="lv-ready-marker" phx-hook="LvReady" style="display:none"></div>
    {@inner_content}
    """
  end
end
