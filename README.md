# ecommerce

Migros benzeri, adım adım geliştirilen bir e-ticaret projesi.

**Durum:** Başlangıç aşaması. Backend iskeleti eklendi.

## Dokümanlar
- [Mimari](docs/ARCHITECTURE.md)
- [Task listesi](docs/TASKS.md)
- [API](docs/API.md)

## Kurulum ve çalıştırma

### Backend
Gerekenler: JDK 21 ve Maven 3.6.3 veya üstü. Kontrol için: `java -version` ve `mvn -v`
(`mvn -v` çıktısındaki Java sürümü de 21 veya üstü olmalı).

İlk çalıştırmada bağımlılıklar indirileceği için internet bağlantısı gerekir.

Komutlar repo kök klasöründen başlar:

```bash
cd backend
mvn test              # testleri çalıştırır
mvn spring-boot:run   # uygulamayı 8080 portunda başlatır
```

Uygulama çalışırken ikinci bir terminalde:

```bash
curl -i http://localhost:8080/api/health
```

Beklenen: `200` durum kodu ve `{"status":"UP"}`. Uygulamayı durdurmak için `Ctrl+C`.
