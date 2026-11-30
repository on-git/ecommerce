# ecommerce

Migros benzeri, adım adım geliştirilen bir e-ticaret projesi.

**Durum:** Başlangıç aşaması. Backend iskeleti eklendi.

## Dokümanlar
- [Mimari](docs/ARCHITECTURE.md)
- [Task listesi](docs/TASKS.md)
- [API](docs/API.md)

## Kurulum ve çalıştırma

### Backend
Gereken: JDK 21. Kontrol için: `java -version` ve `javac -version`.
Maven'ı ayrıca kurmana gerek yok; projedeki Maven Wrapper (`mvnw`) uygun Maven sürümünü ilk çalıştırmada indirir.

İlk çalıştırmada Maven ve bağımlılıklar indirileceği için internet bağlantısı gerekir.

Komutlar repo kök klasöründen başlar (Git Bash, macOS, Linux). PowerShell veya CMD kullanıyorsan `./mvnw` yerine `.\mvnw.cmd` yaz.

```bash
cd backend
./mvnw test              # testleri çalıştırır
./mvnw spring-boot:run   # uygulamayı 8080 portunda başlatır
```

Uygulama çalışırken ikinci bir terminalde:

```bash
curl -i http://localhost:8080/api/health
```

Beklenen: `200` durum kodu ve `{"status":"UP"}`. Uygulamayı durdurmak için `Ctrl+C`.
