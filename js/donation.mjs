// Safely calculate the annual total even if `monthly` is undefined or missing `amount`.
export function calculateAnnualTotal(monthly = {}, months = 12) {
  const amount = monthly?.amount ?? 0;
  return amount * months;
}
