# Loan EMI Calculator

A responsive React application that estimates a loan's monthly EMI, total interest and total repayment amount.

## Features

- Inputs for loan amount, annual interest rate and tenure.
- Tenure can be entered in years or months.
- Live calculation as inputs change.
- Validation for empty, non-numeric, negative and out-of-range values.
- Handles a 0% interest rate without a division-by-zero error.
- Indian rupee formatting and responsive layout.

## EMI formula

For a positive monthly interest rate:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` is the principal loan amount.
- `r` is the monthly interest rate (annual rate / 12 / 100).
- `n` is the number of monthly instalments.

When the interest rate is 0%, EMI is `P / n`.

## Run locally

1. Install [Node.js](https://nodejs.org/).
2. Extract this project and open its folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown by Vite (usually `http://localhost:5173`).

To create a production build, run `npm run build`.

## Assumptions

- Interest is calculated on a reducing monthly balance.
- Tenure is a positive whole number of months or years.
- Maximum supported tenure is 600 months (50 years).
- This is an educational estimate; lender-specific fees, insurance and rounding are not included.
