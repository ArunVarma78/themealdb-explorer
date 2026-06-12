import { useNavigate } from 'react-router-dom';

function youtubeEmbedUrl(url) {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|v=)([\w-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export default function MealDetailView({ meal }) {
  const navigate = useNavigate();
  const embedUrl = youtubeEmbedUrl(meal.youtubeUrl);

  return (
    <article className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
      <div className="relative">
        {meal.thumbnail && (
          <img src={meal.thumbnail} alt={meal.name} className="h-56 w-full object-cover sm:h-72" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-3 rounded-lg bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur hover:bg-white/30"
          >
            ← Back
          </button>
          <h1 className="text-3xl font-bold text-white sm:text-4xl" style={{ fontFamily: 'var(--font-display)' }}>
            {meal.name}
          </h1>
          <p className="mt-1 text-sm text-white/90">
            {[meal.category, meal.area].filter(Boolean).join(' · ')}
          </p>
        </div>
      </div>

      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="mb-3 text-lg font-semibold text-ink-900">Ingredients</h2>
          <ul className="space-y-2 rounded-2xl bg-stone-50 p-4">
            {meal.ingredients.map((item) => (
              <li
                key={`${item.name}-${item.measure}`}
                className="flex items-start justify-between gap-3 border-b border-stone-200/70 pb-2 last:border-0 last:pb-0"
              >
                <span className="text-sm font-medium text-ink-900">{item.name}</span>
                <span className="text-sm text-ink-500">{item.measure || '—'}</span>
              </li>
            ))}
          </ul>

          {meal.tags.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-ink-500">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {meal.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {meal.sourceUrl && (
            <a
              href={meal.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex text-sm font-semibold text-brand-700 hover:underline"
            >
              View original recipe →
            </a>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="mb-3 text-lg font-semibold text-ink-900">Instructions</h2>
            <div className="whitespace-pre-line rounded-2xl bg-stone-50 p-4 text-sm leading-7 text-ink-700">
              {meal.instructions}
            </div>
          </div>

          {embedUrl && (
            <div>
              <h2 className="mb-3 text-lg font-semibold text-ink-900">Video tutorial</h2>
              <div className="aspect-video overflow-hidden rounded-2xl bg-stone-900 shadow-sm">
                <iframe
                  src={embedUrl}
                  title={`${meal.name} video`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
