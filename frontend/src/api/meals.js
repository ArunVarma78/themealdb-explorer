const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api/v1';

async function fetchJson(path) {
  const response = await fetch(`${API_BASE}${path}`);

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message ?? `Request failed (${response.status})`);
  }

  const json = await response.json();
  return json.data;
}

export function getCategories() {
  return fetchJson('/categories');
}

export function searchMeals(query) {
  return fetchJson(`/meals/search?q=${encodeURIComponent(query)}`);
}

export function getMealsByCategory(category) {
  return fetchJson(`/meals/category/${encodeURIComponent(category)}`);
}

export function getRandomMeal() {
  return fetchJson('/meals/random');
}

export function getMealById(id) {
  return fetchJson(`/meals/${id}`);
}
