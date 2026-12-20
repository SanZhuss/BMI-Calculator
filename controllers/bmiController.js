const path = require('path');
const fs = require('fs/promises');
const { calculateBMI } = require('../models/bmiModel');

async function showCalculator(req, res) {
    try {
        const filePath = path.join(__dirname, '..', 'public', 'main.html');
        const html = await fs.readFile(filePath, 'utf8');

        res.status(200).send(html);
    } catch (error) {
        console.error('Could not read the calculator page:', error.message);

        res.status(500).json({
            error: 'Could not load the calculator page'
        });
    }
}

function calculateBmiResult(req, res) {
    const { weight, height } = req.body;

    if (weight === undefined || weight === '' ||
        height === undefined || height === '') {
        return res.status(400).json({
            error: 'Please enter both weight and height.'
        });
    }

    const weightNumber = Number(weight);
    const heightNumber = Number(height);

    if (!Number.isFinite(weightNumber) || weightNumber <= 0 ||
        !Number.isFinite(heightNumber) || heightNumber <= 0) {
        return res.status(400).json({
            error: 'Weight and height must be finite positive numbers.'
        });
    }

    const result = calculateBMI(weightNumber, heightNumber);

    return res.status(200).json(result);
}

module.exports = {
    showCalculator,
    calculateBmiResult
};
