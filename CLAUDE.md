# CLAUDE.md - AI Assistant Guide for my-static-site

## Project Overview

This is a **WordPress-generated static HTML site** for [gozonnepanelen.nl](https://gozonnepanelen.nl), a Dutch-language informational site about solar panels (zonnepanelen). The static HTML is generated from a WordPress instance using the **Simply Static Pro** plugin, then committed to this repository and auto-deployed via FTP.

## Architecture & Workflow

```
WordPress (source of truth) → Simply Static Pro (generates HTML) → Git repo → GitHub Actions → FTP deploy
```

- **There is no local build step.** The repository contains pre-built static HTML files.
- **Content authoring happens in WordPress**, not by editing HTML files directly.
- **Deployment is automatic**: any push to the repo triggers FTP sync to production.

## Technology Stack

| Component | Technology |
|-----------|-----------|
| Source CMS | WordPress |
| Static Generator | Simply Static Pro |
| Theme | Divi (Elegant Themes) |
| Forms | Gravity Forms |
| SEO | Yoast SEO v22.5, Rank Math SEO |
| Carousel | DG Carousel (Swiper) |
| JS Library | jQuery 3.x |
| Language/Locale | Dutch (nl-NL) |
| Deployment | GitHub Actions + FTP |
| Server | ftp.gozonnepanelen.nl |

## Directory Structure

```
/
├── .github/workflows/main.yml   # CI/CD: FTP deploy on push
├── index.html                   # Homepage
├── wp-content/
│   ├── plugins/                 # WordPress plugin assets
│   │   ├── gravityforms/        # Form CSS/JS
│   │   ├── simply-static/       # Static generator assets
│   │   ├── dg-carousel/         # Carousel/slider (Swiper)
│   │   └── real-time-auto-find-and-replace/
│   ├── themes/Divi/             # Divi theme assets (CSS/JS/fonts)
│   ├── et-cache/                # Divi compiled CSS (per-page)
│   └── uploads/                 # Media files (images)
├── wp-includes/                 # WordPress core JS utilities
├── <topic-slug>/index.html      # 40+ content pages (one per topic)
├── author/admin/                # Author archive page
├── category/                    # Category archive pages
├── feed/                        # RSS feed
├── sitemap_index.xml            # XML sitemaps (Rank Math)
├── page-sitemap.xml
├── post-sitemap.xml
├── category-sitemap.xml
├── main-sitemap.xsl             # Sitemap XSL stylesheet
└── simply-static.txt            # Simply Static Pro marker
```

### Content Pages

Each content page lives in its own directory as `<slug>/index.html`. Topics are all solar-panel related, e.g.:
- `zonnepanelen-kopen/` - Buying solar panels
- `zonnepanelen-installateurs/` - Solar panel installers
- `hoeveel-zonnepanelen-heb-ik-nodig/` - How many panels do I need

## Deployment

**CI/CD** is configured in `.github/workflows/main.yml`:
- **Trigger**: Every `git push` to any branch
- **Action**: `SamKirkland/FTP-Deploy-Action@v4.3.5`
- **Target**: `ftp.gozonnepanelen.nl`
- **Credentials**: FTP username `gozonnepanelennl`, password stored in GitHub Secrets (`ftp_password`)

**Warning**: Pushing to any branch triggers deployment. Be cautious with pushes to non-main branches if the FTP action is not branch-filtered.

## Development Guidelines

### What to Know Before Making Changes

1. **Do not edit HTML content directly** unless you understand this is a static export. Content changes should ideally go through the WordPress source. Direct HTML edits will be overwritten on the next Simply Static export.
2. **Asset files are minified** — the repository contains production-ready minified CSS/JS. Source files live in the WordPress instance.
3. **No build tools are needed** — there is no `package.json`, no bundler, no transpiler. The repo is pure static files.
4. **No test suite exists** — there are no automated tests. Validation is manual.
5. **No linting or formatting tools** are configured.

### Safe Changes to Make Directly

- `.github/workflows/` — CI/CD pipeline configuration
- `sitemap_index.xml` and related sitemap files — if sitemaps need manual correction
- Adding new static files (images, documents) to `wp-content/uploads/`
- `README.md`, `CLAUDE.md` — documentation files

### Changes That Require Caution

- Editing any `index.html` file — these are generated; direct edits will be lost on next export
- Modifying `wp-content/themes/Divi/` — theme assets should match the WordPress source
- Modifying `wp-content/plugins/` — plugin assets should match the WordPress source
- Modifying `wp-content/et-cache/` — these are compiled/cached CSS files

## Key Conventions

- **URL structure**: Clean URLs using directory-based routing (`/topic-slug/index.html`)
- **Language**: All content is in Dutch (nl-NL)
- **SEO**: Pages include structured data (JSON-LD), Open Graph tags, and Twitter Card metadata
- **Responsive**: Divi theme provides responsive design out of the box
- **No .gitignore**: All generated files are tracked in the repository

## Git Workflow

- `main` — production branch, deployed on push
- Feature branches (`claude/*`) — used for isolated changes
- Commits follow a simple pattern: describe what was updated/added
- There are no pre-commit hooks or branch protection rules
