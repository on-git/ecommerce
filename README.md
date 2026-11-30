# ecommerce

Migros benzeri, adım adım geliştirilen bir e-ticaret projesi.

**Durum:** Başlangıç aşaması. Backend ve frontend iskeletleri eklendi.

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

### Frontend
Gereken: Node.js 22.12 veya üstü (npm ile birlikte gelir). Kontrol için: `node -v` ve `npm -v`.

İlk kurulumda paketler indirileceği için internet bağlantısı gerekir. Komutlar repo kök klasöründen başlar:

```bash
cd frontend
npm install       # paketleri kurar
npm run dev       # geliştirme sunucusunu başlatır
```

Terminalde yazan adresi (varsayılan: `http://localhost:5173`) tarayıcıda aç. `UP` durumunu görmek için backend'in ayrı bir terminalde çalışıyor olması gerekir (yukarıdaki Backend adımları).

Geliştirme sunucusu `/api` isteklerini `http://localhost:8080` adresine iletir. Production ortamındaki API yönlendirmesi henüz ayarlanmadı.

Test ve production build (`frontend/` içinde; backend gerekmez):

```bash
npm test          # testleri bir kez çalıştırır
npm run build     # tip kontrolü yapar ve dist/ klasörüne build alır
```
