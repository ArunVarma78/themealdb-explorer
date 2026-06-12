function textOrNull(node, field) {
  const value = node?.[field];
  if (value == null || String(value).trim() === '') return null;
  return String(value).trim();
}

export function toCategories(response) {
  const categories = response?.categories ?? [];
  return categories.map((node) => ({
    id: textOrNull(node, 'idCategory'),
    name: textOrNull(node, 'strCategory'),
    thumbnail: textOrNull(node, 'strCategoryThumb'),
    description: textOrNull(node, 'strCategoryDescription'),
  }));
}

export function toMealSummaries(response) {
  const meals = response?.meals;
  if (!meals) return [];
  return meals.map(toMealSummary);
}

export function toMealSummary(node) {
  return {
    id: textOrNull(node, 'idMeal'),
    name: textOrNull(node, 'strMeal'),
    thumbnail: textOrNull(node, 'strMealThumb'),
    category: textOrNull(node, 'strCategory'),
    area: textOrNull(node, 'strArea'),
  };
}

export function toMealDetail(response) {
  const node = response?.meals?.[0];
  if (!node) {
    const error = new Error('Meal not found');
    error.statusCode = 404;
    throw error;
  }

  return {
    id: textOrNull(node, 'idMeal'),
    name: textOrNull(node, 'strMeal'),
    category: textOrNull(node, 'strCategory'),
    area: textOrNull(node, 'strArea'),
    instructions: node.strInstructions || '',
    thumbnail: textOrNull(node, 'strMealThumb'),
    youtubeUrl: textOrNull(node, 'strYoutube'),
    sourceUrl: textOrNull(node, 'strSource'),
    ingredients: extractIngredients(node),
    tags: extractTags(node.strTags),
  };
}

function extractIngredients(node) {
  const ingredients = [];

  for (let i = 1; i <= 20; i += 1) {
    const name = String(node[`strIngredient${i}`] ?? '').trim();
    const measure = String(node[`strMeasure${i}`] ?? '').trim();
    if (name) ingredients.push({ name, measure });
  }

  return ingredients;
}

function extractTags(tags) {
  if (!tags) return [];
  return tags
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
}
