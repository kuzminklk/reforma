# 0007 — Vercel static deployment model

Status: accepted
Date: 2026-11-28

## Context

The site is a static one-page marketing site in three locales with no backend,
no personal data and no runtime configuration. It needs a host that serves
prerendered HTML quickly, handles image optimisation, gives preview deployments
and supports a custom domain later. The team works in a shared workspace and
deploys from git.

## Decision

Deploy on Vercel as a Next.js project built from the repository:

- Build: `pnpm build`; install: `pnpm install`; output: `.next`; Node.js 24.x;
  framework preset Next.js; production branch `main`; root directory is the
  repository root.
- Locales are prerendered at build time by `generateStaticParams`; there is no
  API route, server action or edge function, so every page is static HTML plus
  client islands.
- **No environment variables are required.** The canonical base URL resolves in
  this order: `NEXT_PUBLIC_SITE_URL`, then `VERCEL_PROJECT_PRODUCTION_URL`, then
  `VERCEL_URL`, then the fallback `https://reforma.vercel.app`
  (`src/lib/site.ts`). Canonical URLs, `hreflang`, Open Graph URLs, sitemap,
  robots and JSON-LD all use that base, so pointing the project at a custom
  domain (or setting `NEXT_PUBLIC_SITE_URL`) updates them on the next build.
- Response headers are declared in `next.config.ts` (`X-Content-Type-Options`,
  `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy`) plus
  immutable caching for `/fonts/**` and a week of caching with
  `stale-while-revalidate` for `/images/**`.
- Deploy through the GitHub integration (push to `main` → production, other
  branches → previews) rather than a CLI token. Roll back by promoting a
  previous immutable deployment or by reverting the offending commit.
- No `vercel.json` is needed; project settings stay at Next.js defaults. No
  secrets ever live in the repository.

## Consequences

- Fast static delivery, edge caching and no server maintenance; cold starts are
  not a concern for the page itself.
- `next/image` optimisation is handled by the host (sharp-backed), so local
  `pnpm start` must also have `sharp` installed — it is a regular dependency.
- Preview deployments make design review easy and keep production stable.
- The canonical host follows Vercel unless configured; adding a custom domain in
  the dashboard is enough for a correct build.
- No server-side logic means no server-side personalisation, analytics or
  A/B testing without revisiting this ADR.
- The repository is a submodule of `kuzminklk/artificial-intelligence`; the
  Vercel project must import the standalone repository (root = repository root),
  not the parent monorepo path.

## Alternatives considered

- **Static export (`output: 'export'`)** — removes the image optimiser and the
  nice defaults; not needed because Vercel serves the standard Next build
  statically for this page.
- **Netlify/GitHub Pages/Cloudflare Pages** — viable, but Vercel gives the
  smoothest Next.js image/metadata behaviour and preview flow for this team.
- **A VPS with nginx** — more operational work for no benefit.

Related: [README deployment section](../../README.md#deployment),
[ADR 0001](0001-nextjs-app-router-next-intl.md),
[ADR 0003](0003-single-page-anchor-structure.md).
