// Small helper functions used on many pages: money format, delivery fee and delivery dates.

// Delivery rules (change these numbers to change the whole shop)
export const DELIVERY_FEE = 200 // NPR, per order
export const FREE_DELIVERY_OVER = 5000 // orders at or above this subtotal ship free
export const DELIVERY_DAYS_MIN = 10
export const DELIVERY_DAYS_MAX = 15

// 1450 -> "NPR 1,450"   (en-IN gives Nepali/Indian style grouping: 1,45,000)
export function formatNPR(amount) {
  return 'NPR ' + Number(amount || 0).toLocaleString('en-IN')
}

export function deliveryFee(subtotal) {
  if (subtotal <= 0 || subtotal >= FREE_DELIVERY_OVER) return 0
  return DELIVERY_FEE
}

function addDays(date, days) {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

function shortDate(date) {
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

// Returns e.g. "11 Dec – 16 Dec" counted from the given date (default: today)
export function deliveryWindow(fromDate = new Date()) {
  const start = addDays(fromDate, DELIVERY_DAYS_MIN)
  const end = addDays(fromDate, DELIVERY_DAYS_MAX)
  return `${shortDate(start)} – ${shortDate(end)}`
}

export function formatDateTime(iso) {
  return new Date(iso).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
