# The site is the same on every platform, so it's built once on the build machine; the arm64 image then only copies
# files into nginx, nothing runs under emulation.
FROM --platform=$BUILDPLATFORM node:26.13.1-alpine@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5 AS build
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
