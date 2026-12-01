import { checkHealth } from './api/health'
import { useRequest } from './useRequest'

export type BackendStatus = 'loading' | 'up' | 'error'

export function useBackendStatus(): BackendStatus {
  const { status } = useRequest(checkHealth)

  return status === 'success' ? 'up' : status
}
