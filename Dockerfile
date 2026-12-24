# Static build of the SPA (react-router ssr:false) served by nginx.
# Used by Coolify for https://mustafalieren.tr. GitHub Pages is deployed separately
# by .github/workflows/deploy.yml.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# terminal.mustafalieren.tr: the terminal alone, at "/"
RUN VITE_MAIN_SITE_URL=https://mustafalieren.tr npm run build \
    && mv build/client /terminal
# mustafalieren.tr
RUN VITE_TERMINAL_URL=https://terminal.mustafalieren.tr/ npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build/client /usr/share/nginx/html
COPY --from=build /terminal /usr/share/nginx/terminal
EXPOSE 80
