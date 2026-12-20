const express = require('express');
const path = require('path');
const bmiRoutes = require('./routes/bmiRoutes');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', bmiRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: 'Page not found'
    });
});

module.exports = app;
