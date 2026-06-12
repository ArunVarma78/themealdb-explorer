import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMealById } from '../api/meals';
import { ErrorBanner } from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import MealDetailView from '../components/MealDetailView';

export default function MealDetailPage() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    setError(null);

    getMealById(id)
      .then(setMeal)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <LoadingSpinner label="Loading recipe…" />;
  }

  if (error) {
    return <ErrorBanner message={error} />;
  }

  if (!meal) {
    return <ErrorBanner message="Meal not found" />;
  }

  return <MealDetailView meal={meal} />;
}
