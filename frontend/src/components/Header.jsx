import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="border-b border-stone-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="text-left transition hover:opacity-90">
          <p className="text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl" style={{ fontFamily: 'var(--font-display)' }}>
            TheMealDB <span className="text-brand-600">Explorer</span>
          </p>
          <p className="text-xs text-ink-500 sm:text-sm">Discover recipes from around the world</p>
        </Link>
      </div>
    </header>
  );
}
