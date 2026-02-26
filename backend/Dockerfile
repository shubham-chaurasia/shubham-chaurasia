# Purpose: Container image for backend API service.
FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY backend/package.json ./backend/package.json
RUN npm install --workspace backend
COPY backend ./backend
RUN npm --workspace backend run build
EXPOSE 8080
CMD ["npm", "--workspace", "backend", "run", "start"]
