# API

Temel adres (yerel): `http://localhost:8080`

## Uç noktalar

### GET /api/health
Backend'in çalıştığını kontrol eder. Kimlik doğrulama ve istek gövdesi yoktur. İlgili task: #1

Cevap: `200 OK`

```json
{ "status": "UP" }
```
