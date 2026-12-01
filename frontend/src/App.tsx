import ProductList from './ProductList'
import { useBackendStatus, type BackendStatus } from './useBackendStatus'

const messages: Record<BackendStatus, string> = {
  loading: 'Backend durumu kontrol ediliyor…',
  up: 'Backend durumu: UP',
  error:
    'Backend durumu alınamadı. Backend’in çalıştığından emin olup sayfayı yenileyin.',
}

export default function App() {
  const status = useBackendStatus()

  return (
    <main>
      <h1>ecommerce</h1>
      <p role={status === 'error' ? 'alert' : 'status'}>{messages[status]}</p>
      <ProductList />
    </main>
  )
}
