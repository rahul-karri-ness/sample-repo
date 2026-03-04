FROM node:16-alpine
WORKDIR /app
COPY app.js .
RUN npm install express mongoose
EXPOSE 5002
CMD ["node", "app.js"]