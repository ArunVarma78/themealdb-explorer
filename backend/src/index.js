import cors from 'cors';
import express from 'express';
import { createCache } from './cache/createCache.js';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { createMealRoutes } from './routes/mealRoutes.js';
import { createMealService } from './services/mealService.js';

const app = express();
const cache = createCache({ maxSize: env.cacheMaxSize, ttlMs: env.cacheTtlMs });
const mealService = createMealService(cache);

app.use(
  cors({
    origin: env.corsOrigin.split(',').map((origin) => origin.trim()),
  }),
);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/v1', createMealRoutes(mealService));
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`TheMealDB Explorer API running on http://localhost:${env.port}`);
});
