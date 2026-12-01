import { useEffect, useState } from 'react'

export type RequestState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error' }

export const TIMEOUT_MS = 5000

// request her render'da aynı fonksiyon olmalı (component dışında tanımlanmış);
// aksi halde effect her render'da yeniden çalışır.
export function useRequest<T>(request: (signal: AbortSignal) => Promise<T>): RequestState<T> {
  const [state, setState] = useState<RequestState<T>>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    // Cevap hiç gelmezse sayfa sonsuza kadar "yükleniyor"da kalmasın.
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS)
    let ignore = false

    request(controller.signal)
      .then((data) => {
        if (!ignore) setState({ status: 'success', data })
      })
      .catch(() => {
        if (!ignore) setState({ status: 'error' })
      })
      .finally(() => clearTimeout(timeoutId))

    // Component ekrandan kalkarsa isteği iptal et ve sonucunu yok say.
    return () => {
      ignore = true
      clearTimeout(timeoutId)
      controller.abort()
    }
  }, [request])

  return state
}
