# Omar Fawzy — Portfolio API

Secure Node.js + Express REST API backing the portfolio's contact form
and protected admin dashboard.

## Quick start

```bash
cd server
npm install
cp .env.example .env        # fill in your values
npm run dev                 # http://localhost:5000
```

The API runs with an **in-memory store** when `MONGODB_URI` is unset
(development convenience). Set a MongoDB URI for durable storage.

## Environment

Copy `.env.example` → `.env` and configure:

| Variable | Purpose |
| --- | --- |
| `PORT` | HTTP port (default 5000) |
| `CLIENT_ORIGIN` | Allowed CORS origin for the frontend |
| `MONGODB_URI` | MongoDB connection string (optional in dev) |
| `JWT_SECRET` | Session signing secret — **required in production** |
| `JWT_EXPIRES_IN` | Session lifetime (default 2h) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Bootstrap admin credentials |
| `SMTP_*`, `NOTIFY_INBOX` | Email notification transport (optional) |

Generate a strong secret:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## API

| Method | Route | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/contact` | public (rate-limited 5/15min) | Submit contact message |
| POST | `/api/auth/login` | public (rate-limited 8/15min) | Login → HTTP-only cookie |
| POST | `/api/auth/logout` | cookie | Clear session |
| GET | `/api/auth/me` | cookie | Session probe |
| GET | `/api/messages` | admin | List messages |
| PATCH | `/api/messages/:id` | admin | Toggle status |
| DELETE | `/api/messages/:id` | admin | Delete message |
| GET | `/api/health` | public | Health check |

## Security stack

- **Helmet** security headers, `x-powered-by` disabled
- **CORS** restricted to `CLIENT_ORIGIN`, credentials enabled
- **Rate limiting** on contact + login endpoints
- **Validation** + **sanitization** on every input (HTML-escaped, length-capped)
- **10kb** request body limit
- **bcrypt** password hashing (12 rounds)
- **JWT in HTTP-only, SameSite=Lax cookies** (secure in production) — no tokens in localStorage
- Server-side route protection via `requireAuth` middleware
- Uniform login errors (no account enumeration)
- Stack traces never exposed in production

## Frontend wiring

Set `VITE_API_URL` in the frontend `.env` when the API runs on a
different origin (e.g. `http://localhost:5000`). Omit it when the API
is reverse-proxied under the same domain.
