defmodule TestAppWeb.Examples.IndexLive do
  use TestAppWeb, :live_view

  # Mirrors upstream index.html's page registry 1:1 (order, icon, title, description).
  @pages [
    %{
      href: "/examples/basic",
      icon: "📦",
      title: "Basic Examples",
      description:
        "Core features including single/range modes, date formats, localization, and multi-month layouts."
    },
    %{
      href: "/examples/sizes",
      icon: "📏",
      title: "Calendar Sizing",
      description:
        "Control calendar size with the unified density system for fonts, spacing, and cell dimensions."
    },
    %{
      href: "/examples/theming",
      icon: "🎭",
      title: "Theming",
      description:
        "Customize appearance with CSS custom properties and see multiple themes in action."
    },
    %{
      href: "/examples/base-variables",
      icon: "🎨",
      title: "Base Variables",
      description:
        "Theme-designer typography variables for fonts, sizes, weights, and line heights."
    },
    %{
      href: "/examples/badges-tooltips",
      icon: "🏷️",
      title: "Badges & Tooltips",
      description:
        "Display badges and tooltips using static arrays, dynamic callbacks, or HTML tooltips."
    },
    %{
      href: "/examples/custom-rendering",
      icon: "✨",
      title: "Custom Rendering",
      description:
        "Advanced customization with slots and render callbacks for dynamic day cell content."
    },
    %{
      href: "/examples/events",
      icon: "⚡",
      title: "Events & Callbacks",
      description:
        "Event system and beforeDateSelectCallback for validation and control of date selections."
    },
    %{
      href: "/examples/api-methods",
      icon: "🔧",
      title: "API Methods",
      description:
        "Control the date picker programmatically using public API methods and properties."
    },
    %{
      href: "/examples/javascript-instantiation",
      icon: "🔨",
      title: "JavaScript Instantiation",
      description:
        "Create and configure date pickers programmatically for dynamic applications."
    },
    %{
      href: "/examples/buttons",
      icon: "🎯",
      title: "Button Configuration",
      description:
        "Control button visibility, create custom presets, and enable multi-range selection."
    },
    %{
      href: "/examples/responsive",
      icon: "📱",
      title: "Responsive Behavior",
      description:
        "Modal positioning mode, viewport-tier widths, container-query inner layout, and auto-engage on small screens."
    },
    %{
      href: "/examples/logging",
      icon: "🐛",
      title: "Logging & Debugging",
      description:
        "Built-in logging system with categorized debug output for development and troubleshooting."
    },
    %{
      href: "/examples/time-picker",
      icon: "⏱️",
      title: "Time / Datetime Picker (v1.14)",
      description:
        ~S(picker-mode="time" and "datetime" — rolling-list time UI alongside the calendar.)
    },
    %{
      href: "/examples/localization",
      icon: "🌍",
      title: "Localization & Custom Names",
      description:
        "locale, week-start-day, and the month_names / weekday_names overrides — declarative attributes and runtime push_update/3."
    },
    %{
      href: "/examples/colocated-hooks",
      icon: "🧩",
      title: "Colocated Hooks",
      description:
        "Dynamic per-day badges via getDateMetadataCallback — the client hook JS colocated in the LiveView .ex (no demos.js, no bundler)."
    }
  ]

  def mount(_params, _session, socket) do
    {:ok,
     socket
     |> assign(:page_title, "keen_web_daterangepicker — examples")
     |> assign(:pages, @pages)
     |> assign(:upstream_version, Keenmate.WebDaterangepicker.upstream_version())
     |> assign(:wrapper_version, Application.spec(:keen_web_daterangepicker, :vsn) |> to_string())}
  end

  def render(assigns) do
    ~H"""
    <style>
      body { background: #f0f2f5; min-height: 100vh; padding: 2rem; max-width: none; }
      .page-container { max-width: 1200px; margin: 0 auto; }
      .header-card { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; padding: 2.5rem 3rem; margin-bottom: 2rem; color: white; }
      .header-card h1 { font-size: 2.5rem; font-weight: 700; margin: 0 0 0.5rem 0; color: white; border-bottom: none; padding-bottom: 0; }
      .header-card .subtitle { font-size: 1.1rem; opacity: 0.9; margin: 0 0 1rem 0; }
      .version-badge { display: inline-block; background: rgba(255, 255, 255, 0.2); padding: 0.35rem 0.85rem; border-radius: 8px; font-size: 0.875rem; font-weight: 500; margin-right: 0.5rem; }
      .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
      .card-link { background: white; border-radius: 12px; padding: 1.75rem; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08); transition: transform 0.2s ease, box-shadow 0.2s ease; cursor: pointer; text-decoration: none; color: inherit; display: block; }
      .card-link:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12); text-decoration: none; }
      .card-icon { font-size: 2.5rem; margin-bottom: 1rem; filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1)); }
      .card-link h2.card-title { font-size: 1.25rem; font-weight: 600; margin: 0 0 0.5rem 0; color: #1a202c; border-bottom: none; padding-bottom: 0; }
      .card-description { color: #64748b; line-height: 1.6; margin: 0; font-size: 0.95rem; }
      footer { text-align: center; margin-top: 3rem; color: #64748b; font-size: 0.875rem; }
      footer a { color: #667eea; text-decoration: none; }
      footer a:hover { text-decoration: underline; }
      .fixtures-link { margin-top: 2rem; background: white; border-radius: 12px; padding: 1.5rem 1.75rem; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08); }
      .fixtures-link h3 { margin: 0 0 0.5rem; font-size: 1rem; color: #4a5568; }
      .fixtures-link ul { list-style: none; margin: 0; padding: 0; line-height: 1.6; }
      .fixtures-link a { font-size: 0.9rem; color: #667eea; }
      .fixtures-link code { font-size: 0.8rem; color: #64748b; }
    </style>

    <div class="page-container">
      <header class="header-card">
        <h1>keen_web_daterangepicker</h1>
        <p class="subtitle">
          Phoenix LiveView wrapper for the <code style="color:white;background:rgba(255,255,255,0.15)">&lt;web-daterangepicker&gt;</code> custom element. Themeable, range-aware, form-aware.
        </p>
        <span class="version-badge">wrapper v{@wrapper_version}</span>
        <span class="version-badge">upstream v{@upstream_version}</span>
      </header>

      <div class="cards">
        <a :for={page <- @pages} href={page.href} class="card-link">
          <div class="card-icon">{page.icon}</div>
          <h2 class="card-title">{page.title}</h2>
          <p class="card-description">{page.description}</p>
        </a>
      </div>

      <div class="fixtures-link">
        <h3>E2E test fixtures (Playwright)</h3>
        <ul>
          <li><a href="/test/selection">selection & mode</a> <code>/test/selection</code></li>
          <li><a href="/test/form">form integration</a> <code>/test/form</code></li>
          <li><a href="/test/events">LV hook events</a> <code>/test/events</code></li>
          <li>
            <a href="/test/attributes">snake_case → kebab-case mapping</a>
            <code>/test/attributes</code>
          </li>
          <li><a href="/test/localization">locale & custom names</a> <code>/test/localization</code></li>
        </ul>
      </div>

      <footer>
        <p>
          Built by <a href="https://github.com/keenmate" target="_blank">KeenMate</a>
          · <a href="https://github.com/keenmate/keen-web-daterangepicker" target="_blank">Hex repo</a>
          · <a href="https://github.com/keenmate/web-daterangepicker" target="_blank">Upstream component</a>
        </p>
      </footer>
    </div>
    """
  end
end
