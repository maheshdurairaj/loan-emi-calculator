import { useMemo, useState } from 'react';

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;

  // A zero-interest loan is repaid in equal principal instalments.
  if (monthlyRate === 0) return principal / months;

  const factor = (1 + monthlyRate) ** months;
  return (principal * monthlyRate * factor) / (factor - 1);
}

export default function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('5');
  const [unit, setUnit] = useState('years');

  const principal = Number(amount);
  const annualRate = Number(rate);
  const tenureNumber = Number(tenure);
  const months = unit === 'years' ? tenureNumber * 12 : tenureNumber;

  const errors = {
    amount:
      amount.trim() === '' || !Number.isFinite(principal) || principal <= 0
        ? 'Enter a loan amount greater than ₹0.'
        : principal > 1000000000
          ? 'Maximum loan amount is ₹1,00,00,00,000.'
          : '',
    rate:
      rate.trim() === '' || !Number.isFinite(annualRate) || annualRate < 0
        ? 'Enter an annual interest rate of 0% or more.'
        : annualRate > 100
          ? 'Interest rate cannot exceed 100%.'
          : '',
    tenure:
      tenure.trim() === '' || !Number.isInteger(tenureNumber) || tenureNumber <= 0
        ? 'Enter a whole-number tenure greater than 0.'
        : months > 600
          ? 'Maximum tenure is 600 months (50 years).'
          : '',
  };

  const hasErrors = Object.values(errors).some(Boolean);

  const result = useMemo(() => {
    if (hasErrors) return null;
    const emi = calculateEmi(principal, annualRate, months);
    const totalPayment = emi * months;
    return {
      emi,
      totalInterest: totalPayment - principal,
      totalPayment,
    };
  }, [hasErrors, principal, annualRate, months]);

  const handleChange = (setter) => (event) => setter(event.target.value);

  return (
    <main className="page">
      <section className="calculator" aria-labelledby="title">
        <header className="header">
          <div className="logo" aria-hidden="true">₹</div>
          <div>
            <p className="eyebrow">PLAN YOUR REPAYMENTS</p>
            <h1 id="title">Loan EMI Calculator</h1>
            <p className="subtitle">Estimate your monthly instalment and total loan cost.</p>
          </div>
        </header>

        <div className="layout">
          <section className="form-panel" aria-label="Loan details">
            <div className="field">
              <label htmlFor="amount">Loan amount (₹)</label>
              <input
                id="amount"
                type="number"
                min="1"
                max="1000000000"
                step="1000"
                inputMode="numeric"
                value={amount}
                onChange={handleChange(setAmount)}
                aria-invalid={Boolean(errors.amount)}
                aria-describedby={errors.amount ? 'amount-error' : undefined}
              />
              {errors.amount && <small className="error" id="amount-error">{errors.amount}</small>}
            </div>

            <div className="field">
              <label htmlFor="rate">Annual interest rate (%)</label>
              <input
                id="rate"
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={rate}
                onChange={handleChange(setRate)}
                aria-invalid={Boolean(errors.rate)}
                aria-describedby={errors.rate ? 'rate-error' : undefined}
              />
              {errors.rate && <small className="error" id="rate-error">{errors.rate}</small>}
            </div>

            <div className="field">
              <label htmlFor="tenure">Loan tenure</label>
              <div className="tenure-control">
                <input
                  id="tenure"
                  type="number"
                  min="1"
                  step="1"
                  value={tenure}
                  onChange={handleChange(setTenure)}
                  aria-invalid={Boolean(errors.tenure)}
                  aria-describedby={errors.tenure ? 'tenure-error' : undefined}
                />
                <select
                  value={unit}
                  onChange={(event) => setUnit(event.target.value)}
                  aria-label="Tenure unit"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
              {errors.tenure && <small className="error" id="tenure-error">{errors.tenure}</small>}
            </div>
            <p className="hint">Tenure must be a whole number. Maximum tenure is 50 years.</p>
          </section>

          <section className="results" aria-live="polite" aria-label="EMI results">
            <p className="result-caption">YOUR MONTHLY EMI</p>
            {result ? (
              <>
                <p className="emi">{inr.format(result.emi)}</p>
                <div className="rule" />
                <div className="result-row">
                  <span>Total interest</span>
                  <strong>{inr.format(result.totalInterest)}</strong>
                </div>
                <div className="result-row">
                  <span>Total amount payable</span>
                  <strong>{inr.format(result.totalPayment)}</strong>
                </div>
                <div className="result-row">
                  <span>Number of instalments</span>
                  <strong>{months}</strong>
                </div>
              </>
            ) : (
              <div className="invalid">
                <strong>Calculation unavailable</strong>
                <span>Correct the highlighted fields to view your estimate.</span>
              </div>
            )}
            <p className="disclaimer">
              Estimate only. Actual repayment may vary based on lender terms, fees and rounding.
            </p>
          </section>
        </div>
      </section>
      <footer>Simple, transparent loan planning.</footer>
    </main>
  );
}