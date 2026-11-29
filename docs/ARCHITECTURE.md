# Mimari

## Teknolojiler
| Katman | Seçim | Durum |
|---|---|---|
| Frontend | React + TypeScript | Planlandı |
| Backend | Java + Spring Boot | Planlandı |
| Veritabanı | SQL (öneri: PostgreSQL) | Henüz kesinleşmedi |

Java sürümü ve build aracı henüz kesinleşmedi.

## Klasör yapısı (planlanan)
- `backend/`: Spring Boot uygulaması
- `frontend/`: React uygulaması
- `docs/`: ortak dokümanlar

## Sonraki aşamalar
Yoğun eşzamanlı kullanım, bildirim gibi asenkron işler ve gerekirse Docker.

## Çalışma düzeni
- Sohbetler birbirinin konuşmalarını bildiğini varsaymaz; `main` branch'indeki dosyaları esas alır.
- Her task ayrı bir branch ve pull request ile ilerler.
- PR açıklamasında ne yapıldığı ve nasıl test edildiği yazılır.
- Push, PR açma ve merge için proje sahibinin onayı gerekir.

| Dosya | Güncelleyen sohbet |
|---|---|
| `README.md` | İlgili task'ı yapan |
| `docs/ARCHITECTURE.md` | Planlama |
| `docs/TASKS.md` | Planlama |
| `docs/API.md` | Backend |
