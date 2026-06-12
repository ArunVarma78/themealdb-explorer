import { Link } from 'react-router-dom';

export default function MealCard({ meal }) {
  return (
    <Link
      to={`/meal/${meal.id}`}
      className="group block overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="aspect-[4/3] overflow-hidden bg-stone-100">
        {meal.thumbnail ? (
          <img
            src={meal.thumbnail}
            alt={meal.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-3xl">🍲</div>
        )}
      </div>
      <div className="p-4">
        <h3 className="line-clamp-2 font-semibold text-ink-900">{meal.name}</h3>
        <p className="mt-1 text-xs text-ink-500">
          {[meal.category, meal.area].filter(Boolean).join(' · ') || 'Recipe'}
        </p>
      </div>
    </Link>
  );
}
