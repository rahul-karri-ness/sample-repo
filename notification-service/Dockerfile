FROM node:16-alpine
WORKDIR /app
COPY main.js .
RUN npm install @nestjs/core amqplib express
EXPOSE 5006
CMD ["node", "main.js"]