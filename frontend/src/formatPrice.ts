// API'de para birimi alanı yok; #7 fiyatların Türk lirası gösterilmesini istiyor.
const priceFormatter = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
})

export function formatPrice(price: number): string {
  return priceFormatter.format(price)
}
