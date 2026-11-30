// Sözleşme: docs/API.md -> GET /api/health -> 200 { "status": "UP" }
export async function checkHealth(signal: AbortSignal): Promise<void> {
  const response = await fetch('/api/health', { signal })

  // fetch, 4xx/5xx cevaplarında hata fırlatmaz; durum kodunu biz kontrol ederiz.
  if (response.status !== 200) {
    throw new Error(`Beklenmeyen durum kodu: ${response.status}`)
  }

  // TypeScript tipleri çalışma anında yoktur; gelen veriyi de kontrol ederiz.
  const body: unknown = await response.json()
  if (typeof body !== 'object' || body === null || !('status' in body) || body.status !== 'UP') {
    throw new Error('Beklenmeyen cevap gövdesi')
  }
}
