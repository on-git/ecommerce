import { fetchProducts } from './api/products'
import { formatPrice } from './formatPrice'
import { useRequest } from './useRequest'

function ProductListContent() {
  const state = useRequest(fetchProducts)

  if (state.status === 'loading') {
    return <p role="status">Ürünler yükleniyor…</p>
  }

  if (state.status === 'error') {
    return (
      <p role="alert">
        Ürünler alınamadı. Backend’in çalıştığından emin olup sayfayı yenileyin.
      </p>
    )
  }

  if (state.data.length === 0) {
    return <p role="status">Ürün bulunamadı.</p>
  }

  return (
    <ul className="product-list">
      {/* Sıralama yapmıyoruz: API'nin döndüğü sıra korunur. */}
      {state.data.map((product) => (
        <li key={product.id}>
          <span className="product-name">{product.name}</span>
          <span className="product-price">{formatPrice(product.price)}</span>
        </li>
      ))}
    </ul>
  )
}

export default function ProductList() {
  return (
    <section aria-labelledby="products-heading">
      <h2 id="products-heading">Ürünler</h2>
      <ProductListContent />
    </section>
  )
}
