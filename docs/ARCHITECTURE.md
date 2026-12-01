# Mimari

## Teknolojiler
| Katman | Seçim | Durum |
|---|---|---|
| Frontend | React (`^19.2.0`) + TypeScript (`~6.0.3`) | Kullanımda |
| Frontend build aracı | Vite (`^8.3.0`) | Kullanımda |
| Frontend test aracı | Vitest (`^5.1.0`) | Kullanımda |
| Backend | Java 21 + Spring Boot 4.2.0 | Kullanımda |
| Backend build aracı | Maven (Maven Wrapper ile) | Kullanımda |
| Veritabanı | PostgreSQL (yerelde 19) | Kullanımda |
| Veritabanı migration aracı | Flyway | Kullanımda |
| Veritabanı erişimi | Spring `JdbcClient` | Kullanımda |

Maven'ı ayrıca kurmak gerekmez; `backend/` içindeki `mvnw` / `mvnw.cmd` kullanılır.

Frontend sürüm aralıkları `frontend/package.json` dosyasından alınmıştır.

## Geliştirmede API erişimi
Vite geliştirme sunucusu `/api` isteklerini proxy ile backend'e (`http://localhost:8080`) iletir. Production ortamındaki API yönlendirmesi henüz ayarlanmadı.

## Klasör yapısı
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
