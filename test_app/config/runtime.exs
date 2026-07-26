import Config

# config/runtime.exs runs *after compilation, before the supervision tree
# starts*, and is the only config file that runs inside an OTP release. It is
# where every value that must vary per deploy is read from the environment.
if config_env() == :prod do
  secret_key_base =
    System.get_env("SECRET_KEY_BASE") ||
      raise """
      environment variable SECRET_KEY_BASE is missing.
      Generate one with: mix phx.gen.secret
      (a 64+ character base64 string)
      """

  host = System.get_env("PHX_HOST", "keen-web-daterangepicker.keenmate.dev")
  port = String.to_integer(System.get_env("PORT", "4070"))

  config :test_app, TestAppWeb.Endpoint,
    server: true,
    url: [host: host, port: 443, scheme: "https"],
    http: [ip: {0, 0, 0, 0}, port: port],
    check_origin: ["https://#{host}"],
    secret_key_base: secret_key_base
end
