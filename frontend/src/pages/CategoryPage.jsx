import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCategories, getMealsByCategory } from '../api/meals';
import CategoryGrid from '../components/CategoryGrid';
import EmptyState from '../components/EmptyState';
import { ErrorBanner } from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import MealGrid from '../components/MealGrid';

export default function CategoryPage() {
  const { categoryName } = useParams();
  const category = decodeURIComponent(categoryName ?? '');

  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingMeals, setLoadingMeals] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCategories()
      .then((response) => setCategories(response.categories))
      .catch((err) => setError(err.message))
      .finally(() => setLoadingCategories(false));
  }, []);

  useEffect(() => {
    if (!category) return;

    setLoadingMeals(true);
    setError(null);

    getMealsByCategory(category)
      .then((response) => setMeals(response.meals))
      .catch((err) => {
        setError(err.message);
        setMeals([]);
      })
      .finally(() => setLoadingMeals(false));
  }, [category]);

  return (
    <div className="space-y-10">
      <ErrorBanner message={error} />

      {loadingCategories ? (
        <LoadingSpinner label="Loading categories…" />
      ) : (
        <CategoryGrid categories={categories} />
      )}

      {loadingMeals ? (
        <LoadingSpinner label={`Loading ${category} recipes…`} />
      ) : meals.length > 0 ? (
        <MealGrid meals={meals} title={`${category} recipes`} />
      ) : (
        <EmptyState
          title="No meals found"
          description="Try picking a different category."
        />
      )}
    </div>
  );
}
