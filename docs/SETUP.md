# Setup and deployment notes

Moved here from the README so the README can stay short. Nothing was removed.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run check        # lint + typecheck + unit tests + static build
npm run test:e2e     # Playwright against ./out (run `npm run build` first)
```

The output is a static site in `out/`, which can be deployed to any free static host.

## Deploy (free)

- **GitHub Pages:** push to `main` on GitHub and set Settings > Pages > Source to **GitHub Actions**. `.github/workflows/pages.yml` builds with `NEXT_PUBLIC_BASE_PATH=/<repo>` and publishes `out/`.
- **Any root-domain host** (Cloudflare Pages, Netlify, Vercel): build command `npm run build`, output folder `out`, no environment variables.

HTTPS is required to install the app on phones.

## AI chat (optional, free)

The Menu has an optional "Ask AI about your results" chat. It is powered by a small Cloudflare Worker that calls Cloudflare Workers AI. The chat sends only the test name, whether the result is above/below/within the report's range, and your question. It never sends report text, values or personal details. The viewer works fine without it.

To enable it:

1. Create a free Cloudflare account.
2. `npx wrangler@4.144.0 login`
3. `npm run worker:deploy` (uses `worker/wrangler.toml`).
4. Copy the printed URL, `https://anatomylens-chat.<subdomain>.workers.dev`.
5. **Local dev:** put `NEXT_PUBLIC_CHAT_URL=<url>` in `.env.local`.
6. **GitHub Pages:** the Worker URL is set in `.github/workflows/pages.yml` (`NEXT_PUBLIC_CHAT_URL`). Change it there if your Worker has a different address.
7. If you host the app somewhere other than localhost or GitHub Pages, edit `ALLOWED_ORIGINS` in `worker/wrangler.toml` to include your site's origin.

The Worker has no login; it is protected only by the origin allow-list and a per-IP rate limit. Free limit: Cloudflare Workers AI gives 10,000 Neurons/day, roughly 1,000 short questions.

## Rebuilding the anatomy model (optional)

The processed models are committed in `public/anatomy/`. To regenerate them, download `isa_BP3D_4.0_obj_99.zip` and the `*_parts_list_e.txt`, `*_element_parts.txt` and `*_inclusion_relation_list.txt` files from https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/ into `assets-src/bp3d/`, then run:

```bash
npm run anatomy:index && npm run anatomy:registry && npm run anatomy:glb
```

This needs Python 3.

## Environment

None are required. The only optional variable is `NEXT_PUBLIC_CHAT_URL` (the deployed chat Worker URL). See `.env.example`.
