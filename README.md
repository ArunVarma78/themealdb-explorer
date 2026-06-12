# TheMealDB Explorer

A full-stack recipe discovery app built with **Node.js** and **React**. The backend proxies the public [TheMealDB API](https://www.themealdb.com/api.php) through a cached REST layer; the frontend lets you search, browse categories, and view full recipe details with embedded YouTube tutorials.

## Features

- Search meals by name
- Browse recipes by category (Beef, Vegan, Dessert, etc.)
- Random meal picker — "I'm feeling hungry"
- Recipe detail pages with ingredients, instructions, tags, and YouTube embed
- Shareable URLs via React Router (`/meal/:id`, `/category/:name`, `/search?q=`)
- Responsive layout for mobile and desktop

## Tech stack

| Layer | Technologies |
|-------|----------------|
| Backend | Node.js, Express, dotenv, lru-cache |
| Frontend | React, Vite, React Router, Tailwind CSS |
| External API | [TheMealDB](https://www.themealdb.com/api.php) (dev key `1`) |

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm

## Getting started

Clone the repository, then run the backend and frontend in separate terminals.

### Backend (port 8080)

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend (port 5173)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Frontend routes

| URL | Description |
|-----|-------------|
| `/` | Home — search, category browser, random meal |
| `/search?q={query}` | Search results |
| `/category/{name}` | Meals in a category |
| `/meal/{id}` | Full recipe detail |

## API reference

Base URL: `http://localhost:8080/api/v1`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/categories` | List all meal categories |
| `GET` | `/meals/search?q={query}` | Search meals by name |
| `GET` | `/meals/category/{name}` | Filter meals by category |
| `GET` | `/meals/random` | Fetch a random meal |
| `GET` | `/meals/{id}` | Get meal details by ID |
| `GET` | `/health` | Server health check |

**Examples**

```bash
curl http://localhost:8080/health
curl http://localhost:8080/api/v1/categories
curl "http://localhost:8080/api/v1/meals/search?q=Arrabiata"
curl http://localhost:8080/api/v1/meals/category/Seafood
curl http://localhost:8080/api/v1/meals/52772
curl http://localhost:8080/api/v1/meals/random
```

All successful responses use the shape `{ "data": ... }`.

## Caching

Upstream API responses are cached in memory with [lru-cache](https://www.npmjs.com/package/lru-cache):

| Setting | Default | Env variable |
|---------|---------|--------------|
| Max entries | 500 | `CACHE_MAX_SIZE` |
| TTL | 30 minutes | `CACHE_TTL_MINUTES` |

Random meal requests bypass the cache so each click returns a new recipe.

## Environment variables

### Backend (`backend/.env`)

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | API server port | `8080` |
| `THEMEALDB_API_BASE_URL` | TheMealDB base URL | `https://www.themealdb.com/api/json/v1` |
| `THEMEALDB_API_KEY` | API key | `1` |
| `CACHE_MAX_SIZE` | Max cache entries | `500` |
| `CACHE_TTL_MINUTES` | Cache expiry in minutes | `30` |
| `CORS_ORIGIN` | Allowed frontend origin | `http://localhost:5173` |

### Frontend (`frontend/.env`)

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:8080/api/v1` |

## Project structure

```
themealdb-explorer/
├── backend/
│   └── src/
│       ├── cache/        # LRU cache setup
│       ├── client/       # TheMealDB HTTP client
│       ├── config/       # Environment config
│       ├── mapper/       # API response → app DTOs
│       ├── middleware/   # Error handling
│       ├── routes/       # REST route definitions
│       └── services/     # Business logic + caching
└── frontend/
    └── src/
        ├── api/          # Backend API calls
        ├── components/   # Reusable UI components
        └── pages/        # Route-level page components
```

## Scripts

| Location | Command | Description |
|----------|---------|-------------|
| `backend/` | `npm run dev` | Start API with nodemon |
| `backend/` | `npm start` | Start API (production) |
| `frontend/` | `npm run dev` | Start Vite dev server |
| `frontend/` | `npm run build` | Production build |

## License

MIT
