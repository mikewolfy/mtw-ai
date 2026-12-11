# MTW AI

Practical guides, a prompt library and small browser tools for using AI to be more productive in personal and professional life.

Live site: https://mikewolfy.github.io/mtw-ai/

## Develop

Requires Node 20+. There are no dependencies.

```sh
node build.mjs        # builds the site into ./docs
npm start             # builds, then serves ./docs on http://localhost:8080
```

`docs/` is generated and not committed. GitHub Actions builds and deploys it.

## Publish with GitHub Pages

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions.**
After that, every push to `main` runs `.github/workflows/pages.yml` and deploys the site.

## Where things live

- `src/pages.mjs`: page definitions and the search index
- `src/layout.mjs`: header, footer and navigation
- `src/content/`: guides, prompts, glossary and resource links
- `src/assets/js/`: the client-side tools (all state stays in the browser)
- `src/assets/css/site.css`: styling
