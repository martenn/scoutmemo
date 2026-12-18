# syntax=docker/dockerfile:1

FROM node:20-alpine AS build
# git: pnpm-lock pins one transitive dependency (@emmetio/css-parser) by git URL.
RUN apk add --no-cache git
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app
COPY package.json pnpm-lock.yaml .npmrc ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

# Unprivileged nginx: the Mikrus LXC host blocks binds below 1024 in containers.
FROM nginxinc/nginx-unprivileged:alpine AS production
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 8083
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget --quiet --tries=1 --spider http://127.0.0.1:8083/ || exit 1
CMD ["nginx", "-g", "daemon off;"]
