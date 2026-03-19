FROM node:18-alpine

WORKDIR /usr/src/app

COPY package*.json ./
COPY shared ./shared/
COPY services/notification-service ./services/notification-service/

RUN npm install -w @node-microservices/notification-service

EXPOSE 4004

CMD ["npm", "start", "-w", "@node-microservices/notification-service"]
