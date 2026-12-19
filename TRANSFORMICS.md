# SocialFlow by Transformics

SocialFlow is Transformics Marketing's branded build of
[Postiz](https://github.com/gitroomhq/postiz-app), an open-source tool to
create, schedule and publish social media posts, licensed under the GNU
AGPL-3.0. The original copyright and licence notices are kept unchanged (see
`LICENSE`).

## Licence duties (AGPL-3.0)

- Keep `LICENSE` and the upstream copyright notices.
- Anyone who uses SocialFlow over the web must be able to get the source code
  of the exact version they are using. This repository stays private; its
  `main` branch is copied to the public repository
  [bhupendrakingle/socialflow-source](https://github.com/bhupendrakingle/socialflow-source).
  The login page's "Source code" link points there by default.
- **Refresh the public copy before every server update**, so it matches what
  clients use: `git push https://github.com/bhupendrakingle/socialflow-source main:main`
  (or ask Claude in the Social media posting platform project to do it).
- Keep client secrets, client configs and deployment notes out of this
  repository: everything on `main` becomes public. `.env` is git-ignored.
- Changes made here stay under AGPL-3.0.

## Branding settings (environment variables)

| Variable            | What it changes                                         | Default                         |
|---------------------|---------------------------------------------------------|---------------------------------|
| `BRAND_NAME`        | Product name in tab titles, logo, emails, all UI text   | `SocialFlow`                    |
| `BRAND_TAGLINE`     | Line under the name on the login page                   | `by Transformics`, shown with the Transformics logo (SocialFlow only) |
| `BRAND_LOGO_URL`    | Logo on the login page and sidebar (replaces icon+name) | bundled SocialFlow icon + name  |
| `BRAND_FAVICON_URL` | Browser tab icon                                        | `/socialflow-icon.svg`          |
| `SOURCE_CODE_URL`   | "Source code" link on the login page (AGPL)             | public socialflow-source repo   |

When `BRAND_NAME` is set to a client's brand, the "by Transformics" tagline is
dropped unless `BRAND_TAGLINE` sets one, so one image can serve several
white-label installs, each with its own environment.

How it works: `libraries/helpers/src/utils/brand.ts` holds the settings. An
i18next post-processor replaces "Postiz" with the brand name in every
translated string, and outgoing emails get the same replacement, so upstream
text changes rarely need touching. The accent colour is Transformics blue
(`#106EEA`) instead of the upstream purple.

## Clients (workspaces)

Each client gets its own **workspace** (Postiz "organization"): its own social
channels, calendar, media library, team and API key. Nothing is shared
between workspaces.

- **Create one:** open the workspace switcher at the top of the app, type the
  client's name in "New client workspace" and press Create. You are its owner
  and are switched to it.
- **Who can create them:** platform super admins, plus the emails listed in
  `WORKSPACE_ADMIN_EMAILS` (comma-separated). Only on installs without Stripe
  billing. Client users cannot create workspaces.
- **Add people:** in the workspace, Settings > Team > invite by email. Give
  Transformics staff Admin, and client staff User (they can approve and post
  but not manage the team).
- **Within one workspace**, channels can also be grouped by "customer" (a
  Postiz feature) to filter the calendar, e.g. a client with several brands.

Keep `DISABLE_REGISTRATION=true` in production so only invited people join.
The very first sign-up on an empty install is always allowed (that becomes the
Transformics owner), and anyone opening a valid team invite link can still
sign up while registration is closed.

## Image and deployment

`.github/workflows/socialflow-image.yml` builds the Docker image on every push
to `main`:

- `ghcr.io/bhupendrakingle/socialflow:latest`
- `ghcr.io/bhupendrakingle/socialflow:<commit-sha>` (pin this on the server)

`deploy/install.sh` sets up a server in one command (checks RAM, disk and
ports, writes `/opt/socialflow` with new secrets, pulls and starts the image,
adds a nightly backup and prints the HTTPS proxy snippet):

```
curl -fsSLO https://raw.githubusercontent.com/bhupendrakingle/socialflow-source/main/deploy/install.sh
sudo bash install.sh <commit-sha>
```

`deploy/docker-compose.yml` is the production compose file (app, Postgres,
Redis, Temporal). Put secrets in a `.env` next to it (`JWT_SECRET`,
`POSTGRES_PASSWORD`, `WORKSPACE_ADMIN_EMAILS` and the social app keys). It
binds the app to `127.0.0.1:4007`; put an HTTPS reverse proxy in front.
Temporal's UI is on `127.0.0.1:8088` because WaFlow uses 8080.

## Taking upstream updates

```
git remote add upstream https://github.com/gitroomhq/postiz-app
git fetch upstream && git merge upstream/main
```

Branding lives in a few small files and env settings, so merges rarely
conflict. After a merge, search for new hard-coded "Postiz" text outside
translations (`grep -rn "Postiz" apps/frontend/src --include=*.tsx`).
