/**
 * Calculates the annual total based on a monthly donation object.
 * If `monthly` is undefined or does not contain an `amount` property,
 * it defaults to 0 to avoid a TypeError.
 *
 * @param {{amount?: number}} monthly - Object containing the monthly amount.
 * @param {number} [months=12] - Number of months to multiply.
 * @returns {number} Annual total.
 */
export function calculateAnnualTotal(monthly, months = 12) {
  const amount = monthly?.amount ?? 0;
  return amount * months;
}
