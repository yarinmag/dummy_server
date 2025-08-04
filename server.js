const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 4000;

app.use(cors());

let counter = 0;

app.get('/timestamp', (req, res) => {
    console.log('request starts - timestamp');
    res.json({ timestamp: new Date().toISOString() });
});

app.get('/random-number', (req, res) => {
    console.log('request starts - random-number');
    const random = Math.floor(Math.random() * 10000);
    res.json({ number: random });
});

app.get('/counter', (req, res) => {
    console.log('request starts - counter');
    counter++;
    res.json({ counter });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

