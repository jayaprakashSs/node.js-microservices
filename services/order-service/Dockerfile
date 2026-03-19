FROM node:18-alpine

WORKDIR /usr/src/app

COPY package*.json ./
COPY shared ./shared/
COPY services/order-service ./services/order-service/

RUN npm install -w @node-microservices/order-service

EXPOSE 4003

CMD ["npm", "start", "-w", "@node-microservices/order-service"]
