export function calculateAnnualTotal(monthly, months = 12) {
  return monthly.amount * months;
}
