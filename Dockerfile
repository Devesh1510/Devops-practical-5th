FROM node:18-alpine
WORKDIR /usr/src/app
COPY server.js .
RUN npm install prom-client
EXPOSE 3000
CMD ["node", "server.js"]
