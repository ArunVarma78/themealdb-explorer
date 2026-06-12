import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCategories, getRandomMeal } from '../api/meals';
import CategoryGrid from '../components/CategoryGrid';
import EmptyState from '../components/EmptyState';
import { ErrorBanner } from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import RandomMealButton from '../components/RandomMealButton';
import SearchBar from '../components/SearchBar';

export default function HomePage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingRandom, setLoadingRandom] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCategories()
      .then((response) => setCategories(response.categories))
      .catch((err) => setError(err.message))
      .finally(() => setLoadingCategories(false));
  }, []);

  const handleSearch = () => {
    const query = searchQuery.trim();
    if (!query) return;
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleRandomMeal = async () => {
    setLoadingRandom(true);
    setError(null);

    try {
      const meal = await getRandomMeal();
      navigate(`/meal/${meal.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingRandom(false);
    }
  };

  return (
    <div className="space-y-10">
      <ErrorBanner message={error} />

      <section className="rounded-3xl border border-stone-200 bg-white/90 p-5 shadow-sm sm:p-8">
        <div className="mb-6 max-w-2xl">
          <h1 className="text-3xl font-bold text-ink-950 sm:text-4xl" style={{ fontFamily: 'var(--font-display)' }}>
            What are you cooking today?
          </h1>
          <p className="mt-2 text-sm text-ink-500 sm:text-base">
            Search thousands of recipes, browse categories, or let us surprise you.
          </p>
        </div>

        <SearchBar value={searchQuery} onChange={setSearchQuery} onSubmit={handleSearch} />

        <div className="mt-4">
          <RandomMealButton onClick={handleRandomMeal} loading={loadingRandom} />
        </div>
      </section>

      {loadingCategories ? (
        <LoadingSpinner label="Loading categories…" />
      ) : (
        <CategoryGrid categories={categories} />
      )}

      <EmptyState
        title="Start exploring"
        description="Search for a dish or tap a category above to see recipes."
      />
    </div>
  );
}
