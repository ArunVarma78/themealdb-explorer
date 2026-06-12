import { env } from '../config/env.js';

const BASE = `${env.mealDbBaseUrl}/${env.mealDbApiKey}`;

async function fetchFromMealDb(path) {
  const response = await fetch(`${BASE}${path}`);

  if (!response.ok) {
    const error = new Error(`TheMealDB request failed (${response.status})`);
    error.statusCode = 502;
    throw error;
  }

  return response.json();
}

export function fetchCategories() {
  return fetchFromMealDb('/categories.php');
}

export function searchMeals(query) {
  return fetchFromMealDb(`/search.php?s=${encodeURIComponent(query)}`);
}

export function filterByCategory(category) {
  return fetchFromMealDb(`/filter.php?c=${encodeURIComponent(category)}`);
}

export function fetchRandomMeal() {
  return fetchFromMealDb('/random.php');
}

export function fetchMealById(id) {
  return fetchFromMealDb(`/lookup.php?i=${encodeURIComponent(id)}`);
}
