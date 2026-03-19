FROM node:18-alpine

WORKDIR /usr/src/app

COPY package*.json ./
COPY shared ./shared/
COPY services/user-service ./services/user-service/

RUN npm install -w @node-microservices/user-service

EXPOSE 4002

CMD ["npm", "start", "-w", "@node-microservices/user-service"]
