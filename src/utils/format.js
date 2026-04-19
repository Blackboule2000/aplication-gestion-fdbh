export const euros = (n) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n || 0)

export const pct = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0)

export const sum = (arr, key) => arr.reduce((t, x) => t + (Number(x[key]) || 0), 0)
