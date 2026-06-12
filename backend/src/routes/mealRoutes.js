import { Router } from 'express';

export function createMealRoutes(mealService) {
  const router = Router();

  router.get('/categories', async (_req, res, next) => {
    try {
      const categories = await mealService.getCategories();
      res.json({ data: { categories } });
    } catch (error) {
      next(error);
    }
  });

  router.get('/meals/search', async (req, res, next) => {
    try {
      const query = String(req.query.q ?? '').trim();
      if (!query) {
        return res.status(400).json({
          timestamp: new Date().toISOString(),
          status: 400,
          error: 'Bad Request',
          message: 'Query parameter "q" is required',
        });
      }

      const meals = await mealService.searchMeals(query);
      res.json({ data: { meals } });
    } catch (error) {
      next(error);
    }
  });

  router.get('/meals/category/:category', async (req, res, next) => {
    try {
      const category = String(req.params.category ?? '').trim();
      if (!category) {
        return res.status(400).json({
          timestamp: new Date().toISOString(),
          status: 400,
          error: 'Bad Request',
          message: 'Category is required',
        });
      }

      const meals = await mealService.getMealsByCategory(category);
      res.json({ data: { meals } });
    } catch (error) {
      next(error);
    }
  });

  router.get('/meals/random', async (_req, res, next) => {
    try {
      const meal = await mealService.getRandomMeal();
      res.json({ data: meal });
    } catch (error) {
      next(error);
    }
  });

  router.get('/meals/:id', async (req, res, next) => {
    try {
      const meal = await mealService.getMealById(req.params.id);
      res.json({ data: meal });
    } catch (error) {
      next(error);
    }
  });

  return router;
}
