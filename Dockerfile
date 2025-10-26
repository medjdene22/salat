# ---------- Stage 1: Build ----------
FROM node:20 AS build

WORKDIR /app

# Copy package files
COPY ./package*.json .

# Install dependencies (include devDependencies for vite/tsc)
RUN npm install --legacy-peer-deps

# Copy the rest of the app source
COPY . .

# Build the app (vite + tsc)
RUN npm run build

# ---------- Stage 2: Production ----------
FROM nginx:alpine AS prod

# Copy the built static files into nginx html dir
# NOTE: Your vite.config.ts should have build.outDir = "../build"
COPY --from=build /app/../build /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
