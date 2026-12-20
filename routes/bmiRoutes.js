const express = require('express');
const router = express.Router();
const bmiController = require('../controllers/bmiController');

router.get('/', bmiController.showCalculator);

router.post('/calculate-bmi', bmiController.calculateBmiResult);

module.exports = router;
