const { NestFactory } = require('@nestjs/core');
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Notification Service Running!'));

app.listen(5006, () => console.log('Notification Service on 5006'));