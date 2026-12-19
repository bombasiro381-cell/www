export function calculateAnnualTotal(monthly = {}, months = 12) {
  // Guard against undefined or missing `amount`; treat missing as 0
  const amount = monthly?.amount ?? 0;
  return amount * months;
}
