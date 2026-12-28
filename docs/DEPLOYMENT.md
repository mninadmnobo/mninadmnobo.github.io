# Deployment

Live at **https://mninadmnobo.github.io**. Every push to `main` deploys automatically via
[`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml).

## Pipeline

```
push to main
  └─ checkout, Node 22, pnpm 10.9.0
  └─ resolve NEXT_PUBLIC_BASE_PATH from the repository name
  └─ pnpm install --frozen-lockfile
  └─ pnpm lint          ← blocks the deploy
  └─ pnpm typecheck     ← blocks the deploy
  └─ pnpm build         ← next build, then postbuild
  └─ verify export      ← asserts .nojekyll, social-card.jpg, index.html exist
  └─ upload-pages-artifact (./out)
  └─ deploy-pages
```

There is no manual step. `workflow_dispatch` allows a re-run without a commit.

---

## One-time repository setup

**Settings → Pages → Source → GitHub Actions.** If it is set to "Deploy from a branch" the
workflow uploads an artifact that never gets served.

The workflow already declares what it needs:

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

---

## Base path

The same build works from the user site and from a project repository. The workflow compares
the repository name against `<owner>.github.io`:

| Repository | `NEXT_PUBLIC_BASE_PATH` | Serves from |
| :--- | :--- | :--- |
| `mninadmnobo.github.io` | `''` | `https://mninadmnobo.github.io/` |
| anything else | `/<repo>` | `https://mninadmnobo.github.io/<repo>/` |

`components/ui/link.tsx` prefixes internal hrefs, so no data file records where the site is
mounted. To test a subpath build locally:

```bash
NEXT_PUBLIC_BASE_PATH=/portfolio pnpm build
```

---

## What `postbuild` fixes

[`scripts/postbuild.mjs`](../scripts/postbuild.mjs) does one thing `next build` does not.
It is GitHub Pages specific and asserted in CI.

### `.nojekyll`

Pages runs Jekyll over the published tree by default, and Jekyll ignores directories starting
with an underscore. Without this marker the whole `_next/` directory is dropped and the site
loads as unstyled HTML with no JavaScript.

## Link-preview picture

`public/social-card.jpg` is what Telegram, WhatsApp, Facebook, LinkedIn and X show for the
link. `scripts/social-card.mjs` draws it from the built home page; run it again after changing
the hero. Apps cache the picture by address, so raise the `?v=` number in
`SEO_CONFIG.assets.og` when it changes.

---

## Verifying a deploy

```bash
curl -sI https://mninadmnobo.github.io/social-card.jpg | grep -i content-type
# expect: content-type: image/jpeg

curl -s https://mninadmnobo.github.io/ | grep -o 'og:image[^>]*'
curl -sI https://mninadmnobo.github.io/_next/static/ | head -1
curl -s https://mninadmnobo.github.io/sitemap.xml
```

Then paste the URL into a social debugger (LinkedIn Post Inspector, Facebook Sharing
Debugger) to confirm the card renders and to bust their cache.

---

## Troubleshooting

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Site loads unstyled, no JS | `.nojekyll` missing — Jekyll stripped `_next/` | Confirm `postbuild` ran; CI's verify step catches this |
| Link preview shows an old image | The app cached it | Refresh it in the app's debugger (Telegram: `@WebpageBot`), and raise `?v=` in `SEO_CONFIG.assets.og` |
| 404 on every asset | `basePath` mismatch | Check the workflow's resolved `NEXT_PUBLIC_BASE_PATH` against the repository name |
| Contact form silently fails | Domain not allowed in EmailJS | Add the origin to the allowed-domains list in the EmailJS dashboard |
| Deploy succeeds, nothing changes | Pages source set to a branch | Settings → Pages → Source → GitHub Actions |
| `pnpm install --frozen-lockfile` fails | `pnpm-lock.yaml` out of date | Run `pnpm install` locally and commit the lockfile |

---

## Custom domain

1. Add the domain in Settings → Pages.
2. Add `public/CNAME` containing the bare domain — it is copied into `out/` by the export.
3. Update `profile.siteUrl` in `lib/data/profile.ts`. It feeds `metadataBase`, canonical
   URLs, the sitemap, robots and the JSON-LD, so it is the only place the URL is written.
