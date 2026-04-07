FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

# Enable corepack for yarn/pnpm if needed, or simply use npm.
# We'll rely on volume mounts for code and node_modules in dev.
ENV HOST 0.0.0.0
ENV PORT 3004
EXPOSE 3004

CMD ["npm", "run", "dev"]
