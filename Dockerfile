# Stage 1: check the site and stamp asset links (same steps as the GitHub Pages deploy).
FROM node:22-alpine AS build
WORKDIR /src
COPY scripts/ scripts/
COPY deploy/ deploy/
COPY vercel.json ./
COPY public/ public/
RUN node scripts/check.mjs && node scripts/stamp.mjs

# Stage 2: serve it with nginx as a non-root user.
FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/security-headers.inc /etc/nginx/conf.d/security-headers.inc
COPY --from=build --chown=root:root --chmod=a+rX,go-w /src/public/ /usr/share/nginx/html/
USER 101
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
