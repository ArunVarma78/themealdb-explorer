import * as mealDbClient from '../client/mealDbClient.js';
import { toCategories, toMealDetail, toMealSummaries } from '../mapper/mealMapper.js';

export function createMealService(cache) {
  async function withCache(key, fetcher) {
    const cached = cache.get(key);
    if (cached !== undefined) return cached;

    const value = await fetcher();
    cache.set(key, value);
    return value;
  }

  return {
    getCategories() {
      return withCache('categories', async () => {
        const response = await mealDbClient.fetchCategories();
        return toCategories(response);
      });
    },

    searchMeals(query) {
      const key = `search:${query.toLowerCase()}`;
      return withCache(key, async () => {
        const response = await mealDbClient.searchMeals(query);
        return toMealSummaries(response);
      });
    },

    getMealsByCategory(category) {
      const key = `category:${category.toLowerCase()}`;
      return withCache(key, async () => {
        const response = await mealDbClient.filterByCategory(category);
        return toMealSummaries(response);
      });
    },

    async getRandomMeal() {
      const response = await mealDbClient.fetchRandomMeal();
      return toMealDetail(response);
    },

    getMealById(id) {
      return withCache(`meal:${id}`, async () => {
        const response = await mealDbClient.fetchMealById(id);
        return toMealDetail(response);
      });
    },
  };
}
