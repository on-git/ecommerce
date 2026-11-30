import { useEffect, useState } from 'react'
import { checkHealth } from './api/health'

export type BackendStatus = 'loading' | 'up' | 'error'

export const TIMEOUT_MS = 5000

export function useBackendStatus(): BackendStatus {
  const [status, setStatus] = useState<BackendStatus>('loading')

  useEffect(() => {
    const controller = new AbortController()
    // Cevap hiç gelmezse sayfa sonsuza kadar "yükleniyor"da kalmasın.
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS)
    let ignore = false

    checkHealth(controller.signal)
      .then(() => {
        if (!ignore) setStatus('up')
      })
      .catch(() => {
        if (!ignore) setStatus('error')
      })
      .finally(() => clearTimeout(timeoutId))

    // Component ekrandan kalkarsa isteği iptal et ve sonucunu yok say.
    return () => {
      ignore = true
      clearTimeout(timeoutId)
      controller.abort()
    }
  }, [])

  return status
}
