# LyteStoa

**LyteStoa** is a lightweight, self-contained Hugo theme purpose-built for curating, showcasing, and embedding playable HTML5 game galleries. Designed for studios, solo developers, and arcade portals, it pairs a clean editorial game catalog with a distraction-free, browser-native playable stage—with no frontend frameworks or runtime CDN dependencies.

## Key Features

- **Dual-Route Game Architecture:** Every entry in `content/games/` automatically powers both a rich detail page (`/games/<slug>/`) and a dedicated playable stage (`/play/<slug>/`) via Hugo module mounts. Play pages are marked `noindex, follow` and canonicalize back to the game detail page to keep search indexing clean.
- **Playable Game Stage:** Embeds HTML5 builds in a responsive, aspect-ratio-locked viewport (`aspect_ratio`, defaulting to `16/9`) with `fullscreen`, `gamepad`, and `autoplay` permissions. Includes a vanilla JS fullscreen toggle that automatically focuses the game iframe.
- **Configurable Homepage Hero:** Customize the hero title, tagline, and About heading, and toggle the primary CTA button on or off globally (`show_hero_cta`) or per page, with optional custom URL and label.
- **Self-Hosted Font Awesome Free Icons:** Bundles Font Awesome Free **v7.3.1** locally under `static/fontawesome/` (toggleable via `use_font_awesome`, default `true`) with optional icon and icon-only rendering for header navigation links.
- **Flexible Build Hosting:** Host builds locally under `static/builds/<slug>/index.html` or point to an external URL via `build_url` in front matter.
- **Rich Game Metadata & Taxonomies:** Out-of-the-box support for `genres` and `tags` taxonomies, status badges (`badge`, `is_new`, `featured`), structured `controls` ("How to play"), `screenshots`, optional `developer` (automatically hidden when blank), `engine`, `version`, `license`, `repo_url`, and related-games recommendations.
- **Built-in SEO & Structured Data:** Generates Open Graph, Twitter Card, and canonical tags alongside Schema.org JSON-LD (`WebSite` on the homepage and `VideoGame` with `PlayAction` on game pages; `author` is omitted when `developer` is blank).
- **Screenshots Gallery & Lightbox:** Optional game screenshots section rendered beneath the game's About content with responsive grid layout, lazy loading, native `<dialog>` lightbox viewer (keyboard arrows, Escape, backdrop close, focus restore), Hugo Pipes WebP `srcset` optimization (with `static/` and external URL fallback), and Schema.org `VideoGame.screenshot` JSON-LD.
- **Performance & Integrity:** Built with pure CSS (dark theme via CSS custom properties) and minimal vanilla JavaScript, minified and fingerprinted with Subresource Integrity (SRI) hashes through Hugo Pipes.

## Theme Structure

```text
lytestoa/
├── archetypes/
│   ├── default.md         # Default content archetype
│   └── games.md           # Game entry archetype with full front matter
├── assets/
│   ├── css/main.css       # Theme stylesheet and design tokens
│   ├── js/screenshots.js  # Optional screenshot lightbox controller
│   └── js/stage.js        # Playable stage fullscreen & focus handler
├── exampleSite/           # Reference site configuration, sample games, and builds
├── layouts/
│   ├── _default/          # Base, list, single, and taxonomy templates
│   ├── games/             # Game gallery list and detail page templates
│   ├── play/              # Playable iframe stage template
│   ├── partials/          # Header, footer, head/meta, game-card, screenshots, image resolver, and JSON-LD
│   └── index.html         # Homepage hero, game gallery, and About section
├── static/
│   ├── fontawesome/       # Self-hosted Font Awesome Free v7.3.1 CSS, webfonts & license
│   └── ...                # Default favicons, webmanifest, and logo assets
├── go.mod                 # Hugo Module definition
├── hugo.toml              # Default params, mounts, taxonomies, and /play build rules
└── theme.toml             # Theme metadata (requires Hugo >= 0.169.0)
```

## Getting Started

### Requirements

- [Hugo](https://gohugo.io/) **v0.169.0** or later

### Installation

#### Option 1: Hugo Modules (Recommended)

In your site configuration (`hugo.yaml`):

```yaml
module:
  imports:
    - path: github.com/dylanhernandez/lytestoa
  mounts:
    - source: content
      target: content
    - source: content/games
      target: content/play
    - source: static
      target: static
    - source: assets
      target: assets
```

#### Option 2: `themes/` Directory

Clone or place `lytestoa` under `themes/lytestoa` and set:

```toml
theme = "lytestoa"
```

If your site overrides `hugo.toml` / `hugo.yaml`, ensure the `content/games` → `content/play` mount and `/play` build `cascade` rules from the theme's `hugo.toml` (or `exampleSite/hugo.toml`) are preserved.

## Key Properties Reference

### Site Parameters (`params`)

| Property | Default | Description |
| --- | --- | --- |
| `subtitle` | `""` | Homepage `<title>` suffix and fallback hero heading. |
| `description` | `""` | Site-wide meta description and JSON-LD `WebSite` description. |
| `tagline` | `""` | Fallback hero description when not set in `content/_index.md`. |
| `use_logo` | `false` | Display the logo image in the header navigation. |
| `logo` | `"logo.webp"` | Logo image path relative to `static/` (or full URL). |
| `logo_text` | `""` | Optional brand text next to the logo (falls back to `site.Title` when `use_logo` is `false`). |
| `show_hero_cta` | `true` | Toggle the homepage hero CTA button on or off globally. |
| `use_font_awesome` | `true` | Load the bundled self-hosted Font Awesome Free v7.3.1 stylesheet. |
| `og_image` | `""` | Default Open Graph / Twitter share image URL or static path. |
| `github_url` | `""` | Fallback GitHub URL used when `menus.main` is not configured. |
| `footer_text` | `"Open source HTML5 games showcase."` | Text rendered inside the site footer. |

### Navigation Menus (`menus.main`)

Standard Hugo menu entries (`name`, `url`, `weight`) support optional Font Awesome icon settings under `params`:

| Property | Default | Description |
| --- | --- | --- |
| `params.icon` | `""` | Font Awesome CSS classes (e.g., `"fa-brands fa-github"`). |
| `params.icon_only` | `false` | When `true` (and `params.icon` is set), renders only the icon and uses `name` for `aria-label` and `title`. |

Example (`hugo.yaml`):

```yaml
menus:
  main:
    - name: Games
      url: "/#games"
      weight: 10
    - name: About
      url: "/#about"
      weight: 20
    - name: GitHub
      url: "https://github.com/your-org"
      weight: 30
      params:
        icon: "fa-brands fa-github"
        icon_only: true
```

### Homepage Front Matter (`content/_index.md`)

| Property | Default | Description |
| --- | --- | --- |
| `hero_title` | `site.Params.subtitle` / `site.Title` | Main heading in the hero section. |
| `tagline` | `site.Params.tagline` / `description` | Introductory paragraph shown under the hero heading. |
| `show_hero_cta` | `site.Params.show_hero_cta` (`true`) | Per-page override to show or hide the hero CTA button. |
| `hero_cta_url` | `"#games"` | Destination URL for the hero CTA button. |
| `hero_cta_text` | `"Play Now"` | Label for the hero CTA button. |
| `games_title` | `"Games"` | Section heading above the homepage game gallery. |
| `about_title` | `"About"` | Section heading above the Markdown body content (`#about`). |

### Game Front Matter (`content/games/<slug>.md`)

| Property | Default | Description |
| --- | --- | --- |
| `title` | — | Game display title. |
| `slug` | filename | URL slug used for `/games/<slug>/` and `/play/<slug>/`. |
| `summary` | `.Summary` | Card teaser shown in galleries (read via `.RawSummary`). |
| `description` | `.Summary` | SEO meta description and JSON-LD `VideoGame` description. |
| `weight` | `0` | Gallery sort order. |
| `playable` | `false` | Enables the `/play/<slug>/` stage and "Play Now" button. |
| `build_url` | `/builds/<slug>/index.html` | Optional custom or external iframe build URL. |
| `aspect_ratio` | `"16/9"` | Stage viewport CSS aspect ratio (e.g., `"16/9"`, `"4/3"`, `"1/1"`). |
| `cover` | placeholder | Object with `image`, `alt`, and optional `caption`. |
| `badge` / `is_new` / `featured` | `""` / `false` | Card status badge (`badge` overrides `"New"` / `"Featured"`). |
| `genres` | `[]` | Genre taxonomy terms displayed on cards, detail pages, and JSON-LD. |
| `tags` | `[]` | Tag taxonomy terms displayed on detail and play pages. |
| `developer` | `""` | Optional creator/studio name. Automatically hidden on game/play pages and omitted from JSON-LD when blank. |
| `engine` | `""` | Optional engine/technology label (e.g., `"HTML5"`). |
| `version` | `""` | Optional game version string (e.g., `"v1.0.0"`). Hidden on game/play pages and omitted from JSON-LD when blank. |
| `license` | `""` | Optional license label (e.g., `"MIT"`). |
| `repo_url` | `""` | Optional repository URL for the "Source Code" button and JSON-LD `codeRepository`. |
| `controls` | `[]` | List of Markdown control hints shown under "How to play". |
| `screenshots` | `[]` | Optional list of screenshot objects (`image`, optional `alt`, `caption`, `width`, `height`) or image path strings. Rendered beneath the About content with a responsive grid, `<dialog>` lightbox, and JSON-LD `screenshot` entries. |
| `operating_system` | `"Web"` | Schema.org `operatingSystem` value. |
| `application_category` | `"Game"` | Schema.org `applicationCategory` value. |

## Adding a Game

Create a new game page using the bundled archetype:

```bash
hugo new games/my-game.md
```

Place your HTML5 game build at `static/builds/my-game/index.html` (or specify `build_url` in front matter), then configure `summary`, `playable`, `aspect_ratio`, `cover`, `screenshots`, `genres`, `tags`, and `controls`.

### Screenshots & Media Best Practices

Store game cover and screenshot images under `assets/images/games/<slug>/` (with the `assets` mount enabled in your site config) rather than Hugo Page Bundles under `content/games/<slug>/`:

- Because `content/games` is mounted to `content/play`, keeping images under `assets/` prevents duplicating image files into `/play/<slug>/`.
- Images resolved from `assets/` automatically get fingerprinted cache-busting URLs, intrinsic `width`/`height` attributes, and responsive WebP `srcset` variants on Hugo Extended.
- Paths under `static/` and external `http(s)://` URLs remain supported as automatic fallbacks.

## Previewing the Example Site

To run the included reference site locally:

```bash
hugo server --source exampleSite --themesDir ../..
```

## License

- **LyteStoa theme:** Released under the [MIT License](LICENSE).
- **Bundled Font Awesome Free v7.3.1 assets** (`static/fontawesome/`): Licensed under CC BY 4.0 (icons), SIL OFL 1.1 (fonts), and MIT (CSS). See [`static/fontawesome/LICENSE.txt`](static/fontawesome/LICENSE.txt) for full terms.
