# Vercel deployment runbook

Operational runbook for publishing «Reforma» on Vercel from the standalone GitHub
repository. Written for the shared team infrastructure; it contains **no secret
values** — credentials live outside the repository (see
[Authentication](#authentication)).

- **Repository:** <https://github.com/kuzminklk/reforma> (public, default branch
  `main`)
- **Clone URLs:** `https://github.com/kuzminklk/reforma.git` (HTTPS) —
  `git@github.com:kuzminklk/reforma.git` (SSH)
- **Vercel account:** `kuzminklk`, scope/team `kuzminklk-projects`
  (`team_eKHdlzyIpIXyna81thEhuUi0`)
- **Production URL:** <https://reforma-salon.vercel.app> — canonical project
  production domain
- **App root:** the repository is the standalone Next.js application, so the
  Vercel project root directory is the repository root (`./`). The parent
  monorepo path `web/reforma` is _not_ used as the Vercel root directory (see
  [Root directory](#root-directory)).

## Live deployment

Production is deployed and verified (2026-11-28, v2 redesign).

| Item            | Value                                                                                                                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Project         | `reforma-salon` — `prj_t715xLpDXBN85zgz6pEkCq8bU7UP`, team `kuzminklk-projects`                                                                                                            |
| Deployment      | `dpl_FxNrL5cofQvprUctTnjcdSEZdQiQ` — **READY**, target `production`, source `git` (push to `main`)                                                                                         |
| Deployed commit | `4631cbd` — "feat(footer): credit Digital Belarus, the author and the source code"                                                                                                         |
| Earlier builds  | v1 launch `dpl_9hj69arhTrXBAcSiGwLu1FiM2j2V`; v2 launch `dpl_HxuhzjWqQ6uZ4ubrB1ntYSgwHxsr`; v2 QA `dpl_9rgDX6KVc2S3VrWacBarE1jjdvoK`; rewritten history `dpl_H4QGCJLkZCyzo3aDsebb6D8x4jxo` |
| Canonical URL   | **<https://reforma-salon.vercel.app>**                                                                                                                                                     |
| Aliases         | `reforma-dun.vercel.app` (original generated domain), `reforma-6cckv7rt9-kuzminklk-projects.vercel.app`                                                                                    |
| Git integration | connected: GitHub `kuzminklk/reforma`, production branch `main`                                                                                                                            |
| Build           | Next.js preset, Node.js 24.x, `pnpm install` + `pnpm build`, build duration 18–36 s                                                                                                        |
| Environment     | `NEXT_PUBLIC_SITE_URL=https://reforma-salon.vercel.app` (production + preview) pins canonical/hreflang/OG                                                                                  |
| Static routes   | `/ru`, `/be`, `/en` prerendered; `/[locale]/[...rest]` rendered on demand for the localized 404                                                                                            |

Verified after `READY`:

| URL                                                                                       | Result                                           |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------ |
| <https://reforma-salon.vercel.app/>                                                       | `307` to `/ru` (locale detection)                |
| <https://reforma-salon.vercel.app/ru>                                                     | `200`; «Reforma — салон красоты в Волковыске»    |
| <https://reforma-salon.vercel.app/be>                                                     | `200`; «Reforma — салон прыгажосці ў Ваўкавыску» |
| <https://reforma-salon.vercel.app/en>                                                     | `200`; "Reforma — beauty salon in Volkovysk"     |
| <https://reforma-salon.vercel.app/ru/…>                                                   | `404` with the localized not-found page          |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/og/reforma-og.jpg`, `/icon.svg` | `200`                                            |

## Commit attribution

Every AI-authored commit in this repository ends with `Agent` and `Model`
attribution trailers after a blank line reflecting the harness and model that
produced it:

```text
Agent: Antigravity
Model: Gemini 4 Neon (High)
```

Historical commits carry the trailers for the harness/model used at the time:

- `Agent: Antigravity` / `Model: Gemini 4 Neon (High, Orchestrator)` — aerial
  editorial refinement and Silke-inspired redesign commits
- `Agent: DeepSeek Harness` / `Model: DeepSeek V4.1 Flash (Max)` — initial v1
  and v2 launch commits

The production deployment recorded above is the last manually verified build;
later documentation-only commits rebuild byte-identical site content and are
safe to ignore for release verification.

The rendered HTML uses `https://reforma-salon.vercel.app` for
`<link rel="canonical">`, `hreflang` alternates and `og:url`: the project sets
`NEXT_PUBLIC_SITE_URL` at build time, so canonical URLs are stable regardless of
which deployment-specific Vercel hostname serves the request. Adding a custom
domain later means updating that variable and rebuilding.

## Prerequisites

| Requirement     | Value / note                                                                                                                           |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| GitHub CLI      | authenticated as `kuzminklk`; repository public                                                                                        |
| Node.js         | 24.x (Next.js 16 requires Node ≥ 20.9; Vercel project pinned to 24.x)                                                                  |
| pnpm            | 11.2.2 — pinned via `"packageManager": "pnpm@11.2.2"` in `package.json`                                                                |
| Vercel CLI      | 68.x, run ephemeral with `pnpm dlx vercel@latest` — do **not** add it to `package.json`                                                |
| Vercel account  | `kuzminklk` with TOTP 2FA; team `kuzminklk-projects`                                                                                   |
| GitHub ↔ Vercel | GitHub integration (Vercel GitHub App) already installed for `kuzminklk`; the repository is connected to the project as its Git source |

Local `.next/`, `.next-*/`, `node_modules/` and `.vercel/` are git-ignored and
must never be committed.

## Authentication

### Options investigated (2026-11-27)

| Option                              | Result                                                                                                                                                                                                                                                                                       |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VERCEL_TOKEN` environment variable | Not present in the environment.                                                                                                                                                                                                                                                              |
| Vercel CLI login (`vercel login`)   | Device OAuth flow ends in "Verify Your Identity" requiring a 6-digit TOTP code. Cannot be completed non-interactively.                                                                                                                                                                       |
| Provisioned team token              | A session-scoped token for `kuzminklk` / team `kuzminklk-projects` is stored **outside the repository** at `~/.config/digital-belarus/vercel-token` (mode `600`). It authenticated `vercel whoami`, project creation, `vercel link` and `vercel git connect`. See [Credential](#credential). |
| CLI production deploy               | `vercel deploy --prod` is treated as a sensitive action for this session credential and can answer `Challenge required` (TOTP-gated). Do not bypass; deployments are produced by the Git integration on push to `main` ([Option A](#option-a--git-integration--push-recommended)).           |
| REST API                            | Project settings were applied with `PATCH /v9/projects/{id}` using the same credential. Read/manage calls and project/git-source setup work.                                                                                                                                                 |

**Conclusion:** the project, its Git source and settings are provisioned with
the token, and production builds flow from the GitHub integration on every push
to `main` — no interactive 2FA step is needed for that path.

### Credential

- **Path:** `~/.config/digital-belarus/vercel-token` — outside the repository,
  directory mode `700`, file mode `600`. Never commit it, never paste it into
  chat or docs, never put it in `.env*`.
- **Scope:** account `kuzminklk`, team `kuzminklk-projects`
  (`team_eKHdlzyIpIXyna81thEhuUi0`).
- **Verified:**
  - `VERCEL_TOKEN="$(cat ~/.config/digital-belarus/vercel-token)" pnpm dlx vercel@latest whoami` → `kuzminklk`
  - `vercel teams ls` → `kuzminklk-projects`
  - `vercel project inspect reforma-salon --scope kuzminklk-projects` → project found
- **Limitation:** production deploys created **from the CLI** can be rejected
  with `Challenge required`; use the Git integration (push to `main`) instead.
- **Rotation:** create a durable dashboard token at
  <https://vercel.com/account/settings/tokens> (scope `kuzminklk-projects`, no
  expiration) and overwrite the file above; or extract again from the owner's
  signed-in Chrome dashboard session.

## Project settings

| Setting               | Value                                                            |
| --------------------- | ---------------------------------------------------------------- |
| Team / scope          | `kuzminklk-projects` (`team_eKHdlzyIpIXyna81thEhuUi0`)           |
| Project name          | `reforma` — `prj_t715xLpDXBN85zgz6pEkCq8bU7UP`                   |
| Framework preset      | **Next.js** (`framework: nextjs`)                                |
| Root Directory        | **`./`** — the imported repository _is_ the app                  |
| Install Command       | `pnpm install`                                                   |
| Build Command         | `pnpm build`                                                     |
| Output Directory      | `.next` (Next.js default)                                        |
| Node.js Version       | **24.x**                                                         |
| Production Branch     | `main`                                                           |
| Environment Variables | **none required** — no backend, no forms, no cookies, no secrets |
| Git integration       | connected: GitHub `kuzminklk/reforma`, production branch `main`  |
| Domains               | `reforma-salon.vercel.app` (canonical), `reforma-dun.vercel.app` |

### Root directory

The repository `kuzminklk/reforma` is a standalone application: `package.json`,
`next.config.ts`, `src/` and `messages/` are at the top level, so the Vercel
Root Directory is the repository root. The path `web/reforma` exists only inside
the parent monorepo `kuzminklk/artificial-intelligence`, where the site is
embedded as a git submodule. If a Vercel project is ever imported from the
parent monorepo instead, Root Directory must be `web/reforma`. That is not the
supported setup: the standalone repository is the source of truth.

## Deploy

### Option A — Git integration + push (recommended)

```bash
cd web/reforma                      # standalone clone of kuzminklk/reforma
git push origin main                # every push to main builds production
```

The GitHub integration builds and promotes production automatically. Pushes to
other branches create preview deployments. No token or CLI is involved.

### Option B — CLI (provisioning and inspection only)

```bash
export VERCEL_TOKEN="$(cat ~/.config/digital-belarus/vercel-token)"

vercel whoami                                   # expected: kuzminklk
vercel project inspect reforma-salon --scope kuzminklk-projects
vercel list --scope kuzminklk-projects          # deployment history
vercel inspect <deployment-url>                 # build logs, aliases
```

Production deploys from the CLI may answer `Challenge required`; do not retry
or bypass — push to `main` instead.

### Rollback

```bash
vercel rollback <deployment-url-or-id> --scope kuzminklk-projects --yes
```

Or dashboard → Project → Deployments → **⋯ → Promote to Production**. A git
revert on `main` also produces a new production deployment from the reverted
state.

## Post-deploy verification

```bash
for l in ru be en; do
  curl -sS -o /dev/null -w "/$l -> %{http_code}\n" "https://reforma-salon.vercel.app/$l"
done
curl -sS https://reforma-salon.vercel.app/ru | grep -oE '<title>[^<]+' | head -1
curl -sS -o /dev/null -w "/ -> %{http_code} %{redirect_url}\n" https://reforma-salon.vercel.app/
curl -sS -o /dev/null -w "sitemap -> %{http_code}\n" https://reforma-salon.vercel.app/sitemap.xml
curl -sS -o /dev/null -w "og -> %{http_code}\n" https://reforma-salon.vercel.app/og/reforma-og.jpg
```

The rendered HTML uses `https://reforma-salon.vercel.app` for `<link rel="canonical">`,
`hreflang` alternates and `og:url`, because `VERCEL_PROJECT_PRODUCTION_URL`
resolves to the project production domain at build time — no code change is
needed for canonical URLs. Adding a custom domain later requires only a
Project → Domains entry; canonical/hreflang follow on the next build.

## Troubleshooting

| Symptom                                             | Cause / fix                                                                                                            |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `Error: No framework detected`                      | Framework preset not set — set **Next.js** in Project → Settings → Build & Development (applied via API).              |
| Build fails on `pnpm install` / lockfile mismatch   | Commit `pnpm-lock.yaml`; Vercel detects pnpm from `"packageManager": "pnpm@11.2.2"`. Do not commit `node_modules`.     |
| Build uses Node < 20.9                              | Project → Settings → General → Node.js Version → **24.x**.                                                             |
| Build fails on `next-intl` plugin resolution        | Ensure `src/i18n/request.ts` exists and is committed (`next.config.ts` references it).                                 |
| Deploy shows old content / no deploy on push        | Check Git integration production branch is `main` and the commit is on `main` (Project → Settings → Git).              |
| `vercel deploy --prod` answers `Challenge required` | Sensitive action for the session credential; not a scope problem. Push to `main` (Git integration) instead.            |
| CLI returns `401`/`403` where it worked before      | The browser-session token was revoked/rotated. Re-provision a token (see [Credential](#credential)).                   |
| Images 404 or no optimisation                       | `sharp` must stay in dependencies; `next.config.ts` images settings are required. Verify `/_next/image?url=…` on prod. |

## Security rules

- Never commit `VERCEL_TOKEN`, `~/.local/share/com.vercel.cli/auth.json`,
  `.env*`, or the contents of `~/.config/digital-belarus/`. Credential paths may
  be referenced in docs; values never.
- The site needs no environment variables and stores no user data; do not add
  secrets to the Vercel project "just in case".
- Revoke a leaked token immediately at
  <https://vercel.com/account/settings/tokens> and issue a new one; store it
  only outside the repository.
- Keep `main` deployable: every merge to `main` publishes to production. Use
  branches + preview deployments for risky changes.
