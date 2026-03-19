FROM node:18-alpine

WORKDIR /usr/src/app

COPY package*.json ./
COPY shared ./shared/
COPY services/auth-service ./services/auth-service/

RUN npm install -w @node-microservices/auth-service

EXPOSE 4001

CMD ["npm", "start", "-w", "@node-microservices/auth-service"]
