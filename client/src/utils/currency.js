// Currency conversion utility
// USD to JPY exchange rate (approximate)
const USD_TO_JPY = 150
// USD to UAH exchange rate (approximate, Ukrainian Hryvnia)
const USD_TO_UAH = 41

export function formatCurrency(amount, currency = 'USD') {
  if (currency === 'JPY') {
    const yenAmount = Math.round(amount * USD_TO_JPY)
    return `¥${yenAmount.toLocaleString('ja-JP')}`
  }
  // UAH uses Ukrainian locale (space as thousands separator, comma as decimal)
  if (currency === 'UAH') {
    const uahAmount = Math.round(amount * USD_TO_UAH)
    return `₴${uahAmount.toLocaleString('uk-UA', { maximumFractionDigits: 0 })}`
  }
  // Default USD
  return `$${amount.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
}

export function formatCurrencyWithDecimals(amount, currency = 'USD', decimals = 0) {
  if (currency === 'JPY') {
    const yenAmount = Math.round(amount * USD_TO_JPY)
    return `¥${yenAmount.toLocaleString('ja-JP')}`
  }
  // UAH uses Ukrainian locale (space as thousands separator, comma as decimal)
  // Do NOT pre-round here — let toLocaleString apply decimals precision on the raw converted value
  if (currency === 'UAH') {
    const uahAmount = amount * USD_TO_UAH
    return `₴${uahAmount.toLocaleString('uk-UA', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`
  }
  // Default USD
  return `$${amount.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`
}

export function convertAmount(amount, currency = 'USD') {
  if (currency === 'JPY') {
    return Math.round(amount * USD_TO_JPY)
  }
  // UAH conversion
  if (currency === 'UAH') {
    return Math.round(amount * USD_TO_UAH)
  }
  return amount
}
