# API

Temel adres (yerel): `http://localhost:8080`

## Uç noktalar

### GET /api/health
Backend'in çalıştığını kontrol eder. Kimlik doğrulama ve istek gövdesi yoktur. İlgili task: #1

Cevap: `200 OK`

```json
{ "status": "UP" }
```

### GET /api/products
Ürünleri `id` sırasıyla (küçükten büyüğe) döner. Kimlik doğrulama, istek gövdesi, sorgu parametresi ve sayfalama yoktur. İlgili task: #5

Cevap: `200 OK`

```json
[
  { "id": 1, "name": "Süt 1 L", "price": 42.50 },
  { "id": 2, "name": "Ekmek", "price": 15.00 },
  { "id": 3, "name": "Yumurta 10'lu", "price": 74.90 }
]
```

| Alan | JSON tipi | Açıklama |
|---|---|---|
| `id` | number (tam sayı) | Ürün kimliği |
| `name` | string | Ürün adı |
| `price` | number (ondalık) | Fiyat; veritabanında iki ondalık basamakla saklanır. Para birimi alanı yoktur. |

Ürün yoksa cevap `200 OK` ve boş listedir:

```json
[]
```

### GET /api/products/{id}
Tek bir ürünü `id` ile döner. Kimlik doğrulama, istek gövdesi ve sorgu parametresi yoktur. İlgili task: #9

Örnek: `GET /api/products/2`

Cevap: `200 OK`

```json
{ "id": 2, "name": "Ekmek", "price": 15.00 }
```

Alanlar, `GET /api/products` içindeki ürün alanlarıyla aynıdır.

| Durum | Cevap |
|---|---|
| Ürün var | `200 OK` ve ürün |
| Ürün yok | `404 Not Found`, gövde yok |
| `id` sayı değil (örneğin `/api/products/abc`) | Özel bir kod yok; Spring'in varsayılan hata cevabı döner (beklenen: `400 Bad Request`) |
