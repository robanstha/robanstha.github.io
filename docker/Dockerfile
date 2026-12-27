FROM node:22-bookworm-slim AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
ARG GA_MEASUREMENT_ID=""
ENV GA_MEASUREMENT_ID=${GA_MEASUREMENT_ID}
RUN npm run build \
  && mkdir -p /out \
  && cp -R dist/portfolio/browser/. /out/ \
  && cp /out/index.html /out/404.html \
  && touch /out/.nojekyll

FROM alpine:3.21 AS export
COPY --from=build /out /out
CMD ["sh", "-c", "ls -la /out"]

FROM nginx:1.27-alpine AS site
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /out /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
