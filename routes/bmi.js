const express = require('express');
const { parsePositive, calculateBmi, getCategory } = require('../utils/bmi');
const renderPage = require('../views/page');

const router = express.Router();
//Get
router.get('/', (req, res) => {
  res.send(renderPage());
});

//Post
router.post('/calculate-bmi', (req, res) => {
  const body = req.body || {};
  const weight = parsePositive(body.weight);
  const height = parsePositive(body.height);

  if (weight === null || height === null) {
    return res.status(400).send(renderPage({
      error: 'Enter numbers greater than 0 for weight and height.',
    }));
  }

  const bmi = calculateBmi(weight, height);

  if (!Number.isFinite(bmi) || bmi <= 0) {
    return res.status(400).send(renderPage({ error: 'out of range >:|' }));
  }

  res.send(renderPage({
    result: { bmi: bmi.toFixed(1), ...getCategory(bmi) },
    values: { weight, height }
  }));
});

module.exports = router;
