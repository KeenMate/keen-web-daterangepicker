import Config

# LiveViewTest drives the endpoint directly — no need to bind the HTTP port.
config :test_app, TestAppWeb.Endpoint, server: false

config :logger, level: :warning
