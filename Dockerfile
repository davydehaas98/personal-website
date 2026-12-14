# The site is the same on every platform, so it's built once on the build machine; the arm64 image then only copies
# files into nginx, nothing runs under emulation.
FROM --platform=$BUILDPLATFORM node:26.13.0-alpine@sha256:8996bb5821d62a8fd9bb27c1cb07462f3fdce6e47d640c6a881ead0b064ce216 AS build
WORKDIR /app
# No git hooks to install in here (Husky runs on pnpm install).
ENV HUSKY=0
COPY package.json pnpm-lock.yaml ./
# The pnpm version pinned in package.json (packageManager); it needs no install scripts.
RUN npm install --global --ignore-scripts "$(node -p "require('./package.json').packageManager")" \
    && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

# Runs as uid 101 on port 8080, writing only to /tmp.
FROM nginxinc/nginx-unprivileged:1.31.7-alpine@sha256:b5047b9b76845eac124358373c6852377c52e4b05834a47647e955dd91cb8f1e
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html
