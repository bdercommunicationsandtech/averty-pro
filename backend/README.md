# Averty Registration API (Mailcow)

FastAPI que recibe el formulario de registro de la landing Angular y envía el correo por SMTP de Mailcow.

En local el front llama `POST /api/register` vía `proxy.conf.json` → `localhost:8000`.

## Requisitos en Mailcow

1. Usa un buzón existente (ej. `register@tudominio.com`) o crea uno para envío.
2. Confirma DNS del dominio (MX, SPF, DKIM, DMARC).
3. Anota host SMTP, usuario y contraseña del buzón.

Puertos habituales:

| Puerto | Uso |
|--------|-----|
| `587` | STARTTLS (recomendado) → `SMTP_USE_TLS=true`, `SMTP_USE_SSL=false` |
| `465` | SMTPS/SSL → `SMTP_USE_TLS=false`, `SMTP_USE_SSL=true`, `SMTP_PORT=465` |

## Variables de entorno

Copia `.env.example` → `.env` y completa:

| Variable | Ejemplo local |
|----------|----------------|
| `CORS_ORIGINS` | `http://localhost:4200` |
| `SMTP_HOST` | hostname Mailcow |
| `SMTP_PORT` | `587` |
| `SMTP_USER` | `register@tudominio.com` |
| `SMTP_PASSWORD` | password del buzón |
| `MAIL_FROM` | `register@tudominio.com` |
| `MAIL_TO` | `register@tudominio.com` |

**No subas `.env` a git.** Solo vive en el servidor (`backend/.env`).

## Probar sin correo

En `backend/.env` pon `MAIL_DRY_RUN=true`. El `POST /api/register` valida el formulario y responde éxito sin abrir SMTP. En la consola de uvicorn verás `MAIL_DRY_RUN: registro aceptado sin correo`.

Déjalo en `false` (o quítalo) cuando quieras el envío real por Mailcow. Hay que reiniciar uvicorn después de cambiar `.env`.

## Arranque local

```bash
cd backend
python -m venv .venv

# Windows
.venv\Scripts\activate

# Linux/macOS
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env   # Windows: copy .env.example .env
```

Edita `.env`, luego:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Pruebas:

- Health: `GET http://localhost:8000/health`
- Docs: `http://localhost:8000/docs`

```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Ana\",\"lastName\":\"Pérez\",\"email\":\"ana@empresa.com\",\"phone\":\"+52 55 1234 5678\"}"
```

## Payload del formulario

```json
{
  "name": "...",
  "lastName": "...",
  "email": "...",
  "phone": "...",
  "website": ""
}
```

`website` es honeypot: debe ir vacío.

## Docker (producción)

```bash
docker build -t averty-api ./backend
docker run --env-file backend/.env -p 8000:8000 averty-api
```

## Checklist Mailcow

- [ ] Buzón `MAIL_FROM` / `SMTP_USER` existe y la password es correcta
- [ ] Puerto 587/465 alcanzable desde el contenedor
- [ ] `MAIL_TO` es un buzón o alias que revisáis
- [ ] Probar envío y, si falla, revisar logs de Postfix/Mailcow
