import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

// Bu dosya backend durumunu test eder; ürün isteği sonuçlanmadan bekler.
function stubFetch(healthImplementation: () => Promise<Response>) {
  const fetchMock = vi.fn((url: string) =>
    url === '/api/health' ? healthImplementation() : new Promise<Response>(() => {}),
  )
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

describe('App', () => {
  it('cevap beklenirken yükleniyor mesajını gösterir', () => {
    // Hiç sonuçlanmayan istek: ekran yükleniyor durumunda kalır.
    stubFetch(() => new Promise<Response>(() => {}))

    render(<App />)

    expect(screen.getByText(/kontrol ediliyor/)).toBeInTheDocument()
  })

  it('backend UP dönünce durumu gösterir', async () => {
    const fetchMock = stubFetch(async () => Response.json({ status: 'UP' }))

    render(<App />)

    expect(await screen.findByText('Backend durumu: UP')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledWith('/api/health', expect.anything())
  })

  it.each([
    ['ağ hatası', () => Promise.reject(new TypeError('Failed to fetch'))],
    ['500 cevabı', async () => new Response(null, { status: 500 })],
    ['beklenmeyen gövde', async () => Response.json({ status: 'DOWN' })],
    ['JSON olmayan gövde', async () => new Response('<html></html>')],
  ])('%s durumunda hata mesajı gösterir', async (_name, implementation) => {
    stubFetch(implementation)

    render(<App />)

    expect(await screen.findByRole('alert')).toHaveTextContent('Backend durumu alınamadı')
  })
})
