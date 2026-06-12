import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT) || 8080,
  mealDbBaseUrl: process.env.THEMEALDB_API_BASE_URL || 'https://www.themealdb.com/api/json/v1',
  mealDbApiKey: process.env.THEMEALDB_API_KEY || '1',
  cacheMaxSize: Number(process.env.CACHE_MAX_SIZE) || 500,
  cacheTtlMs: (Number(process.env.CACHE_TTL_MINUTES) || 30) * 60 * 1000,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
};
