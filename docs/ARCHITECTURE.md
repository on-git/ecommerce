# Mimari

## Teknolojiler
| Katman | Seçim | Durum |
|---|---|---|
| Frontend | React + TypeScript | Planlandı |
| Backend | Java 21 + Spring Boot 4.2.0 | Kullanımda |
| Backend build aracı | Maven (Maven Wrapper ile) | Kullanımda |
| Veritabanı | SQL (öneri: PostgreSQL) | Henüz kesinleşmedi |

Maven'ı ayrıca kurmak gerekmez; `backend/` içindeki `mvnw` / `mvnw.cmd` kullanılır.

## Klasör yapısı
- `backend/`: Spring Boot uygulaması
- `frontend/`: React uygulaması (henüz yok)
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
