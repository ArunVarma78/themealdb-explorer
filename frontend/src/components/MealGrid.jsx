import MealCard from './MealCard';

export default function MealGrid({ meals, title }) {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="text-2xl font-semibold text-ink-950" style={{ fontFamily: 'var(--font-display)' }}>
          {title}
        </h2>
        <span className="text-sm text-ink-500">{meals.length} recipes</span>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {meals.map((meal) => (
          <MealCard key={meal.id} meal={meal} />
        ))}
      </div>
    </section>
  );
}
