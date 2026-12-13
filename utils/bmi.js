function parsePositive(value) {
  if (typeof value !== 'string') return null;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : null;
}

function calculateBmi(weight, height) {
  return weight / (height * height);
}

function getCategory(bmi) {
  if (bmi < 18.5) return { category: 'Underweight', className: 'underweight' };
  if (bmi < 25) return { category: 'Normal weight', className: 'normal' };
  if (bmi < 30) return { category: 'Overweight', className: 'overweight' };
  return { category: 'Obese', className: 'obese' };
}

module.exports = { parsePositive, calculateBmi, getCategory };
