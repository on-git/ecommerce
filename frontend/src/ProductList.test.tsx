import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import ProductList from './ProductList'

function stubFetch(implementation: () => Promise<Response>) {
  const fetchMock = vi.fn(implementation)
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

describe('ProductList', () => {
  it('cevap beklenirken yükleniyor mesajını gösterir', () => {
    stubFetch(() => new Promise<Response>(() => {}))

    render(<ProductList />)

    expect(screen.getByRole('status')).toHaveTextContent('Ürünler yükleniyor')
  })

  it('ürünleri API sırasıyla ve Türk lirası olarak gösterir', async () => {
    // Sıra bilerek id'ye ve ada göre değil: frontend'in yeniden sıralamadığını görürüz.
    const fetchMock = stubFetch(async () =>
      Response.json([
        { id: 2, name: 'Ekmek', price: 15 },
        { id: 3, name: "Yumurta 10'lu", price: 74.9 },
        { id: 1, name: 'Süt 1 L', price: 1234.5 },
      ]),
    )

    render(<ProductList />)

    const items = await screen.findAllByRole('listitem')
    expect(items).toHaveLength(3)
    expect(items[0]).toHaveTextContent('Ekmek₺15,00')
    expect(items[1]).toHaveTextContent("Yumurta 10'lu₺74,90")
    expect(items[2]).toHaveTextContent('Süt 1 L₺1.234,50')
    expect(fetchMock).toHaveBeenCalledWith('/api/products', expect.anything())
  })

  it('liste boşsa ürün bulunamadı mesajını gösterir', async () => {
    stubFetch(async () => Response.json([]))

    render(<ProductList />)

    expect(await screen.findByText('Ürün bulunamadı.')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  const valid = { id: 1, name: 'Ekmek', price: 15 }

  it.each([
    ['ağ hatası', () => Promise.reject(new TypeError('Failed to fetch'))],
    ['500 cevabı', async () => new Response(null, { status: 500 })],
    ['JSON olmayan gövde', async () => new Response('<html></html>')],
    ['liste olmayan gövde', async () => Response.json({ products: [] })],
    ['null kayıt', async () => Response.json([null])],
    ['eksik alan', async () => Response.json([{ id: 1, name: 'Ekmek' }])],
    ['metin olan fiyat', async () => Response.json([{ ...valid, price: '15' }])],
    ['metin olan id', async () => Response.json([{ ...valid, id: '1' }])],
    ['ondalıklı id', async () => Response.json([{ ...valid, id: 1.5 }])],
    ['metin olmayan ad', async () => Response.json([{ ...valid, name: 5 }])],
    ['biri bozuk liste', async () => Response.json([valid, { id: 2 }])],
  ])('%s durumunda hata mesajı gösterir', async (_name, implementation) => {
    stubFetch(implementation)

    render(<ProductList />)

    expect(await screen.findByRole('alert')).toHaveTextContent('Ürünler alınamadı')
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })
})
