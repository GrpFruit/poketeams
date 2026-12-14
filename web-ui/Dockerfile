# Stage 1: compile the Angular app into plain HTML/JS/CSS files.
FROM node:22-alpine AS build
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npx ng build

# Stage 2: serve those files with nginx. Only this stage ends up in the image.
FROM nginx:stable-alpine
# nginx fills ${API_UPSTREAM} into this template when the container starts,
# so the gateway's address is not baked into the image: override it per run.
ENV API_UPSTREAM=http://api-gateway:8080
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /src/dist/web-ui/browser /usr/share/nginx/html
EXPOSE 8080
