# eslamashraf.dev

Source for my personal portfolio at **[eslamashraf.dev](https://eslamashraf.dev)**: a terminal-styled,
single-page site built with React 19, Vite, Tailwind CSS 4 and Framer Motion, served from a Docker
container on my own VPS.

![Preview](public/og.png)

## Editing content

All content (bio, "currently" list, skills, projects, contact links) lives in
[`src/data/portfolioData.js`](src/data/portfolioData.js). Components only render it, so updating the
site normally means editing that one file.

Project entries support:

| field         | notes                                                               |
| ------------- | ------------------------------------------------------------------- |
| `status`      | `live`, `active` (in progress), `research` or `done`                |
| `links.live`  | optional public URL, shown as **visit**                             |
| `links.repo`  | optional public repo, shown as **source**; omit it for private code |

## Local development

```bash
npm ci
npm run dev       # http://localhost:5173
npm run lint
npm run build     # outputs dist/
```

## Project layout

```
src/
  data/portfolioData.js   all site content
  components/             Prompt, Typewriter, Panel, ProjectCard, Contact
  App.jsx                 page layout
  index.css               Tailwind theme, fonts, global styles
public/                   favicon, og.png (social preview), robots.txt, sitemap.xml
docker/                   Nginx config used inside the container
deploy/nginx/             host Nginx vhost (TLS + reverse proxy)
Dockerfile                multi-stage build: node -> nginx-unprivileged
docker-compose.yml        runs the container on 127.0.0.1:8012
```

## Deployment (VPS)

The container serves the built site on port 8080 internally, published only on
`127.0.0.1:8012`. The host Nginx terminates TLS with the wildcard certificate and proxies to it.

**First deploy**

```bash
# 1. get the code
git clone https://github.com/eslam793/myPortfolio.git /srv/portfolio-src
cd /srv/portfolio-src

# 2. build and start the container
docker compose up -d --build
curl -s http://127.0.0.1:8012/healthz      # -> ok

# 3. point the host Nginx at it
cp deploy/nginx/eslamashraf.dev.conf /etc/nginx/sites-available/eslamashraf.dev
nginx -t && systemctl reload nginx
```

**Updating**

```bash
cd /srv/portfolio-src
git pull
docker compose up -d --build
docker image prune -f        # optional: remove the old image
```

### Container hardening

- Runs as a non-root user (`nginx-unprivileged`), read-only root filesystem, `no-new-privileges`
- Published on localhost only; never exposed directly
- Hashed assets cached for a year (`immutable`); `index.html` always revalidated
- Security headers (`nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) plus HSTS on the host
- `/healthz` endpoint used by the Docker healthcheck
