import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getCategories, searchMeals } from '../api/meals';
import CategoryGrid from '../components/CategoryGrid';
import EmptyState from '../components/EmptyState';
import { ErrorBanner } from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import MealGrid from '../components/MealGrid';
import SearchBar from '../components/SearchBar';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';

  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);
  const [searchQuery, setSearchQuery] = useState(query);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingMeals, setLoadingMeals] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCategories()
      .then((response) => setCategories(response.categories))
      .catch((err) => setError(err.message))
      .finally(() => setLoadingCategories(false));
  }, []);

  useEffect(() => {
    setSearchQuery(query);
  }, [query]);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setMeals([]);
      return;
    }

    setLoadingMeals(true);
    setError(null);

    searchMeals(trimmed)
      .then((response) => setMeals(response.meals))
      .catch((err) => {
        setError(err.message);
        setMeals([]);
      })
      .finally(() => setLoadingMeals(false));
  }, [query]);

  const handleSearch = () => {
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setSearchParams({ q: trimmed });
  };

  return (
    <div className="space-y-10">
      <ErrorBanner message={error} />

      <section className="rounded-3xl border border-stone-200 bg-white/90 p-5 shadow-sm sm:p-8">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          onSubmit={handleSearch}
          loading={loadingMeals}
        />
      </section>

      {loadingCategories ? (
        <LoadingSpinner label="Loading categories…" />
      ) : (
        <CategoryGrid categories={categories} />
      )}

      {loadingMeals ? (
        <LoadingSpinner label="Searching recipes…" />
      ) : query.trim() && meals.length > 0 ? (
        <MealGrid meals={meals} title={`Results for "${query}"`} />
      ) : query.trim() ? (
        <EmptyState
          title="No meals found"
          description="Try another search term or pick a category."
        />
      ) : null}
    </div>
  );
}
