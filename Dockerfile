FROM node:18-alpine

WORKDIR /usr/src/app

# set production environment
ENV NODE_ENV=production

# install dependencies
COPY package*.json ./
RUN npm ci --only=production

# copy app
COPY . .

# default port (can be overridden with PORT env)
EXPOSE 5000

CMD ["node", "server.js"]
