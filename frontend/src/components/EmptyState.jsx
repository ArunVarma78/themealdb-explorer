export default function EmptyState({ title, description }) {
  return (
    <div className="rounded-2xl border border-dashed border-stone-300 bg-white/60 px-6 py-14 text-center">
      <p className="text-xl font-semibold text-ink-950" style={{ fontFamily: 'var(--font-display)' }}>
        {title}
      </p>
      {description && <p className="mt-2 text-sm text-ink-500">{description}</p>}
    </div>
  );
}
