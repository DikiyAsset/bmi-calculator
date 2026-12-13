# BMI Calculator in Node.js

Name:Nakipbek Asset
Group:SE-2513

## Objective
Learn Node.js routing and HTTP request handling by building a BMI calculator
## How to run
npm install
npm start
Open http://localhost:3000

## Project structure
| File | Purpose |
| `server.js` | Creates the Express app,starts port 3000 |
| `routes/bmi.js` | `GET /` and `POST /calculate-bmi` |
| `utils/bmi.js` | Validation, BMI formula, categories |
| `views/page.js` | HTML page template |
| `public/style.css` | Styles |

## Steps

### Step 1. Project setup
I initialized the project with `npm init -y` and installed Express with `npm install express`.

![Project setup](screenshots/1screenshot.jpg)

### Step 2. Express server
The server is created in `server.js` and listens on port 3000.

![Server running](screenshots/2screenshot.jpg)

### Step 3. Middleware
`express.urlencoded({ extended: true })` puts form data into `req.body`. `express.static` serves the CSS file.

![Middleware](screenshots/3screenshot.jpg)

### Step 4. Routes and validation
`GET /` returns the form. `POST /calculate-bmi` checks that both values are finite numbers greater than 0, otherwise it responds with status 400 and an error message.

![Form](screenshots/4screenshot.jpg)
![Validation](screenshots/negativenumber.jpg)

### Step 5. BMI result
BMI = weight / height. Categories: below 18.5 which is Underweight,and from 18.5 to below 25 Normal weight, 25 to below 30 Overweight, 30 and above Obese. The assignment lists 24.9 and 29.9 as limits, so I used 25 and 30 to avoid gaps.

![Underweight](screenshots/underweightshot.jpg)
![Normal](screenshots/normalweightshot.jpg)
![Overweight](screenshots/overweightshot.jpg)
![Obese](screenshots/obeseweightshot.jpg)

### Step 6. User interface
The form is centered, fits small screens, and the result is color-coded: blue, green, yellow and red.

![Mobile view](screenshots/adaptivescreenshot.jpg)

## Summary
I set up an Express server, separated routes, logic and view into modules, validated input on both client and server, and styled the page. I understand the difference between GET and POST,and also HTTP status codes.
