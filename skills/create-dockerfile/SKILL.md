---
name: create-dockerfile
description: Write small, repeatable Dockerfiles that do not run as root - multi-stage builds, pinned base images, cached dependency layers, exec-form commands, and a strict .dockerignore. Use when creating or reviewing a Dockerfile or .dockerignore, or when an image is large, slow to build, or runs as root.
license: MIT
compatibility: Requires Docker 24 or later with BuildKit. Optional - hadolint and trivy.
metadata:
  author: famiglio
  category: tooling
  standard: containers
---

# Create Dockerfile

Build images that hold only what the application needs at run time, and that do not run as root.

<!-- requirements:start containers -->

## Requirements

Follow these requirements of the Containers standard (`standards/containers.md`). Cite their IDs in reviews and commit messages.

- **CT-1** (must) Build in one stage, and copy only the runtime files to a final stage, so build tools, development dependencies, and the source never ship.
- **CT-2** (must) Pin the base image to a version, such as `node:24-slim`, or to a digest. Never use `latest`.
- **CT-3** (should) Copy the manifests and the lock file, install, then copy the source, so the installed dependencies stay cached.
- **CT-4** (must) Install with the lock file frozen.
- **CT-5** (must) Run the process as a normal user, such as `USER node` or a numeric UID, and give it the files it writes with `COPY --chown`.
- **CT-6** (must not) Put secrets in `ENV`, `ARG`, or a copied `.env` file. Pass them when the container starts, or use `RUN --mount=type=secret` at build time.
- **CT-7** (must) Start the process with the exec form, `CMD ["node", "dist/index.js"]`, so it receives `SIGTERM` and stops cleanly.
- **CT-8** (must) Keep a strict `.dockerignore` with at least `.git`, `node_modules`, build output, tests, `.env`, `.env.*`, and logs.
- **CT-9** (should) Check the `Dockerfile` with Hadolint, and the image with Trivy, for high and critical vulnerabilities.

<!-- requirements:end -->

## Prerequisites

- The application builds and runs on the computer.
- Read the existing `Dockerfile` and `.dockerignore`.

## Procedure

1. **Use two stages.** Build in the first one, and copy only the result to the second, so build tools, development dependencies, and the source code never ship.
2. **Pin the base image** to a version, such as `node:24-slim`, or to a digest. Never use `latest`.
3. **Order the layers for the cache:** copy the manifests and the lock file, install, then copy the source.
4. **Run as a normal user:** `USER node`, or a numeric UID, before `CMD`. Give it the files it writes with `COPY --chown`.
5. **Keep secrets out of the image.** Never put them in `ENV`, `ARG`, or a copied `.env` file. Pass them when the container starts, or use `RUN --mount=type=secret` at build time.
6. **Use the exec form**, `CMD ["node", "dist/index.js"]`, so the process receives `SIGTERM` and stops cleanly.
7. **Write a strict `.dockerignore`:**

   ```text
   .git
   .github
   node_modules
   dist
   coverage
   tests
   .env
   .env.*
   *.log
   ```

A Node.js app with pnpm:

```dockerfile
# syntax=docker/dockerfile:1

FROM node:24-slim AS builder
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY tsconfig*.json ./
COPY src ./src
RUN pnpm run build && pnpm prune --prod

FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder --chown=node:node /app/package.json ./
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

Node.js 25 and later do not include Corepack. With those images, install pnpm with `npm install -g pnpm@<version>` instead of `corepack enable`.

## Verification

```bash
docker build -t app:check .
docker run --rm --entrypoint id app:check
hadolint Dockerfile
trivy image --severity HIGH,CRITICAL app:check
```

The build succeeds, `id` does not print `uid=0`, and the optional tools report no problems.
