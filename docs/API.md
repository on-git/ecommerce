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

### POST /api/products
Yeni ürün ekler. Kimlik doğrulama yoktur. İlgili task: #11

İstek: `Content-Type: application/json`

```json
{ "name": "Peynir", "price": 99.90 }
```

| Alan | JSON tipi | Kural |
|---|---|---|
| `name` | string | Zorunlu; boş veya yalnızca boşluk olamaz; en fazla 200 karakter |
| `price` | number | Zorunlu; 0 veya büyük; en fazla iki ondalık basamak; tam kısım en fazla 8 basamak (en büyük değer `99999999.99`) |

`id` istekte gönderilmez; veritabanı belirler.

Başarılı cevap: `201 Created`. `Location` başlığı yeni ürünün adresini içerir (örneğin `http://localhost:8080/api/products/4`). Gövde, oluşan üründür:

```json
{ "id": 4, "name": "Peynir", "price": 99.90 }
```

| Durum | Cevap |
|---|---|
| Geçerli istek | `201 Created`, `Location` başlığı ve ürün |
| Kurallardan biri ihlal edilmiş (boş/uzun `name`, eksik/negatif/çok basamaklı `price`) | `400 Bad Request`; veritabanına satır eklenmez |
| Bozuk JSON veya `price` için sayı olmayan değer | `400 Bad Request` |

Hata cevabının gövdesi için özel bir format yoktur; Spring'in varsayılan hata cevabı döner. Hangi alanın hatalı olduğu cevapta ayrıca belirtilmez.
