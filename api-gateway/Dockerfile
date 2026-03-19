FROM node:18-alpine

WORKDIR /usr/src/app

COPY package*.json ./
COPY shared ./shared/
COPY api-gateway ./api-gateway/

RUN npm install -w api-gateway

EXPOSE 3000

CMD ["npm", "start", "-w", "api-gateway"]
