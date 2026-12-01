// Sözleşme: docs/API.md -> GET /api/products -> 200 [{ id, name, price }]
export interface Product {
  id: number
  name: string
  price: number
}

function isProduct(value: unknown): value is Product {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    Number.isInteger(value.id) &&
    'name' in value &&
    typeof value.name === 'string' &&
    'price' in value &&
    Number.isFinite(value.price)
  )
}

export async function fetchProducts(signal: AbortSignal): Promise<Product[]> {
  const response = await fetch('/api/products', { signal })

  if (response.status !== 200) {
    throw new Error(`Beklenmeyen durum kodu: ${response.status}`)
  }

  // Tek bir kayıt bile bozuksa listenin tamamı hata sayılır.
  const body: unknown = await response.json()
  if (!Array.isArray(body) || !body.every(isProduct)) {
    throw new Error('Beklenmeyen cevap gövdesi')
  }
  return body
}
