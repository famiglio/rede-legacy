---
id: containers
title: Containers
summary: 'Build small container images that hold only what runs, pin their base, run as a normal user, and never hold a secret.'
prefix: CT
labels: [security, tooling]
skills: [create-dockerfile]
status: adopted
---

# Containers

> Build small container images that hold only what runs, pin their base, run as a normal user, and never hold a secret.

## Decision

Images are built from a multi-stage `Dockerfile`: the first stage builds, and the last one holds only the runtime, the production dependencies, and the build output. The base image is pinned, the layers are ordered for the cache, the process runs as a normal user in the exec form, and a strict `.dockerignore` keeps the repository, secrets, and local files out of the build.

## Why

A small image starts faster, downloads faster, and has fewer packages with known vulnerabilities. Build tools and source code in the final image add weight and attack surface for nothing. An unpinned base changes under the same tag, so the same `Dockerfile` builds a different image tomorrow. A process that runs as root turns any escape into control of the host. Anyone who can pull an image can read every `ENV`, `ARG`, and copied file in it, so a secret in an image is a published secret.

## Requirements

- **CT-1** (must) Build in one stage, and copy only the runtime files to a final stage, so build tools, development dependencies, and the source never ship.
- **CT-2** (must) Pin the base image to a version, such as `node:24-slim`, or to a digest. Never use `latest`.
- **CT-3** (should) Copy the manifests and the lock file, install, then copy the source, so the installed dependencies stay cached.
- **CT-4** (must) Install with the lock file frozen.
- **CT-5** (must) Run the process as a normal user, such as `USER node` or a numeric UID, and give it the files it writes with `COPY --chown`.
- **CT-6** (must not) Put secrets in `ENV`, `ARG`, or a copied `.env` file. Pass them when the container starts, or use `RUN --mount=type=secret` at build time.
- **CT-7** (must) Start the process with the exec form, `CMD ["node", "dist/index.js"]`, so it receives `SIGTERM` and stops cleanly.
- **CT-8** (must) Keep a strict `.dockerignore` with at least `.git`, `node_modules`, build output, tests, `.env`, `.env.*`, and logs.
- **CT-9** (should) Check the `Dockerfile` with Hadolint, and the image with Trivy, for high and critical vulnerabilities.

## Adopt it

- Agents write or review a `Dockerfile` with the `create-dockerfile` skill.
- Let Renovate update the pinned base images (see the [dependencies](./dependencies.md) standard).
- Pass the runtime configuration as environment variables (see the [runtime configuration](./runtime-configuration.md) standard).

## Examples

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

Breaks the standard:

```dockerfile
FROM node:latest
COPY . .
RUN npm install
ENV API_KEY=abc123
CMD node dist/index.js
```

It uses `latest` (CT-2), copies everything before installing (CT-3, CT-8), runs as root (CT-5), holds a secret (CT-6), and uses the shell form (CT-7).

## Exceptions

- A development image, never pushed to a registry, may skip CT-1.

## Related

- [Secrets](./secrets.md): Keep passwords, keys, and tokens out of Git, logs, and browser bundles, encrypt the env files you commit, and revoke any secret that leaks.
- [Runtime configuration](./runtime-configuration.md): Build once, and configure each environment with environment variables that one module reads, validates, and freezes at startup.
