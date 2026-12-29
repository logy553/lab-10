# Lab 10 - Docker, Railway and CI/CD

Books API (Express + MongoDB) with a small React frontend in `client/`.

## Run locally

API and MongoDB together:

```
docker compose up --build
```

Then open http://localhost:5000/api/health.

API container only (copy `.env.example` to `.env` and set `MONGO_URI` first):

```
docker build -t first-time .
docker run --env-file .env -p 5000:5000 first-time
```

Frontend: `cd client`, `npm install`, `npm run dev`, then open http://localhost:5173.

Tests: `npm test`

## Environment variables

| Name | Service | Meaning |
| --- | --- | --- |
| `PORT` | backend | Port to listen on (default 5000, set by Railway) |
| `MONGO_URI` | backend | MongoDB connection string |
| `CLIENT_URL` | backend | Frontend address allowed by CORS, no trailing slash |
| `VITE_API_URL` | frontend | Backend address, no trailing slash, set before building |

## Deploy on Railway

1. New Project > Deploy from GitHub repo > this repo.
2. + New > Database > MongoDB.
3. Backend > Variables: `MONGO_URI=${{MongoDB.MONGO_URL}}`.
4. Backend > Settings > Networking > Generate Domain. Check `/api/health`.
5. Backend > Settings > turn on Wait for CI.
6. Bonus: add the same repo as a second service with Root Directory `/client`,
   set `VITE_API_URL` to the backend URL and generate a domain.
   Then set `CLIENT_URL` on the backend to the frontend URL.
