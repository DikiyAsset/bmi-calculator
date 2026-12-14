function renderPage({ result, error, values = {} } = {}) {
  const errorBlock = error ? `<p class="message error">${error}</p>` : '';
  const resultBlock = result
    ? `<div class="message ${result.className}">
         <p>Your BMI is <strong>${result.bmi}</strong></p>
         <p>Category: <strong>${result.category}</strong></p>
       </div>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="card">
    <h1>Body Mass calculator</h1>
    <form action="/calculate-bmi" method="POST">
      <label for="weight">Weight (kg)</label>
      <input type="number" id="weight" name="weight" step="any" min="0.01"
             placeholder="" value="${values.weight ?? ''}" required>

      <label for="height">Height (m)</label>
      <input type="number" id="height" name="height" step="any" min="0.01" max="3"
             placeholder="" value="${values.height ?? ''}" required>

      <button type="submit">Calculate</button>
    </form>
    ${errorBlock}
    ${resultBlock}
  </main>
</body>
</html>`;
}
module.exports = renderPage;
