const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Product Service Running!'));

app.listen(5002, () => console.log('Product Service on 5002'));