# ecommerce

Migros benzeri, adım adım geliştirilen bir e-ticaret projesi.

**Durum:** Başlangıç aşaması. Backend ve frontend iskeletleri ile ürün listeleme API'si eklendi. Ana sayfa ürün listesini gösteriyor.

## Dokümanlar
- [Mimari](docs/ARCHITECTURE.md)
- [Task listesi](docs/TASKS.md)
- [API](docs/API.md)

## Kurulum ve çalıştırma

### Veritabanı
Gereken: PostgreSQL (proje sahibinin yerel sürümü: 19). Biri geliştirme, biri test için iki ayrı veritabanı kullanılır. Kurulum bir kez yapılır.

Git Bash'te `postgres` kullanıcısıyla bağlan (sorulan şifre, PostgreSQL kurulumunda belirlediğin şifredir):

```bash
winpty "/c/Program Files/PostgreSQL/19/bin/psql.exe" -U postgres -h localhost -p 5432 -d postgres
```

Kurulumda farklı bir port seçtiysen `5432` yerine onu yaz; aşağıdaki adreslerde de aynı portu kullan. Açılan `psql` ekranında:

```sql
CREATE ROLE ecommerce LOGIN;
\password ecommerce
CREATE DATABASE ecommerce OWNER ecommerce;
CREATE DATABASE ecommerce_test OWNER ecommerce;
\q
```

`\password`, `ecommerce` kullanıcısı için şifreyi ekranda göstermeden sorar. Tabloları elle oluşturma; uygulama ilk açılışta Flyway migration'larını çalıştırır.

### Ortam değişkenleri
Backend komutlarını çalıştıracağın Git Bash terminalinde tanımla (yeni terminalde tekrar gerekir):

```bash
export DB_URL=jdbc:postgresql://localhost:5432/ecommerce
export DB_USERNAME=ecommerce
read -rsp "ecommerce şifresi: " DB_PASSWORD; echo; export DB_PASSWORD

export TEST_DB_URL=jdbc:postgresql://localhost:5432/ecommerce_test
export TEST_DB_USERNAME=ecommerce
export TEST_DB_PASSWORD="$DB_PASSWORD"
```

PowerShell'de aynı değişkenler `$env:DB_URL = "..."` biçiminde tanımlanır. Gerçek şifreyi repo'daki bir dosyaya yazma.

`./mvnw test` yalnızca `TEST_DB_*` değişkenlerini okur. Test veritabanının adı `_test` ile bitmelidir; `TEST_DB_URL` için geliştirme veritabanını kullanma.

### Backend
Gerekenler: JDK 21, yukarıdaki veritabanı kurulumu ve ortam değişkenleri. Java kontrolü için: `java -version` ve `javac -version`.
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

Beklenen: `200` durum kodu ve `{"status":"UP"}`.

```bash
curl -i http://localhost:8080/api/products
```

Beklenen: `200` durum kodu ve üç örnek ürün. Uygulamayı durdurmak için `Ctrl+C`.

### Frontend
Gereken: Node.js 22.12 veya üstü (npm ile birlikte gelir). Kontrol için: `node -v` ve `npm -v`.

İlk kurulumda paketler indirileceği için internet bağlantısı gerekir. Komutlar repo kök klasöründen başlar:

```bash
cd frontend
npm install       # paketleri kurar
npm run dev       # geliştirme sunucusunu başlatır
```

Terminalde yazan adresi (varsayılan: `http://localhost:5173`) tarayıcıda aç. `UP` durumunu ve ürün listesini görmek için backend'in ayrı bir terminalde çalışıyor olması gerekir (yukarıdaki veritabanı, ortam değişkenleri ve Backend adımları). Fiyatlar Türk lirası olarak `tr-TR` biçiminde gösterilir.

Geliştirme sunucusu `/api` isteklerini `http://localhost:8080` adresine iletir. Production ortamındaki API yönlendirmesi henüz ayarlanmadı.

Test ve production build (`frontend/` içinde; backend gerekmez):

```bash
npm test          # testleri bir kez çalıştırır
npm run build     # tip kontrolü yapar ve dist/ klasörüne build alır
```
