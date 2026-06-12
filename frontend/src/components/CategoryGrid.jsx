import { Link, useParams } from 'react-router-dom';

export default function CategoryGrid({ categories }) {
  const { categoryName } = useParams();
  const activeCategory = categoryName ? decodeURIComponent(categoryName) : null;

  return (
    <section>
      <h2 className="mb-4 text-2xl font-semibold text-ink-950" style={{ fontFamily: 'var(--font-display)' }}>
        Browse by category
      </h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {categories.map((category) => {
          const active = activeCategory === category.name;

          return (
            <Link
              key={category.id}
              to={`/category/${encodeURIComponent(category.name)}`}
              className={`flex min-w-[120px] shrink-0 flex-col items-center rounded-2xl border p-3 transition ${
                active
                  ? 'border-brand-500 bg-brand-50 shadow-sm'
                  : 'border-stone-200 bg-white hover:border-brand-100 hover:bg-brand-50/40'
              }`}
            >
              {category.thumbnail ? (
                <img src={category.thumbnail} alt="" className="h-14 w-14 rounded-full object-cover" />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-stone-100 text-xl">
                  🥘
                </div>
              )}
              <span className="mt-2 text-center text-xs font-semibold text-ink-900">{category.name}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
