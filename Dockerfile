# syntax=docker/dockerfile:1

FROM node:22.23.5-alpine AS deps
WORKDIR /app
# husky no tiene .git dentro de la imagen
ENV HUSKY=0
COPY package.json package-lock.json .npmrc ./
RUN npm ci

FROM deps AS builder
# Subruta donde se publica (debe coincidir con la que uses al correr la imagen)
ARG BASE_HREF=/
ENV BASE_HREF=$BASE_HREF
COPY . .
# verify = check + cobertura + build + presupuesto (construye una sola vez)
RUN npm run verify

FROM nginx:1.30.9-alpine AS production
ARG BASE_HREF=/
ENV BASE_HREF=$BASE_HREF
# La imagen de nginx procesa las plantillas con las variables de entorno (${BASE_HREF}).
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY security-headers.conf /etc/nginx/snippets/security-headers.conf
# Con BASE_HREF=/mi-cv/ el sitio queda en /usr/share/nginx/html/mi-cv/
COPY --from=builder /app/dist /usr/share/nginx/html${BASE_HREF}
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO /dev/null "http://127.0.0.1${BASE_HREF}health" || exit 1
