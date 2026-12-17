export function calculateAnnualTotal(monthly = { amount: 0 }, months = 12) {
  // Guard against undefined or missing `amount` using optional chaining and nullish coalescing
  const amount = monthly?.amount ?? 0;
  return amount * months;
}
