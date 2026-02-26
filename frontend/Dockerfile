# Purpose: Container image for frontend React service.
FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY frontend/package.json ./frontend/package.json
RUN npm install --workspace frontend
COPY frontend ./frontend
RUN npm --workspace frontend run build
EXPOSE 5173
CMD ["npm", "--workspace", "frontend", "run", "preview"]
