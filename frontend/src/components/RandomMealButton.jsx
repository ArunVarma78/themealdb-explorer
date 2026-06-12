export default function RandomMealButton({ onClick, loading }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-100 bg-gradient-to-r from-brand-50 to-orange-50 px-5 py-3 text-sm font-semibold text-brand-700 shadow-sm transition hover:border-brand-500 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span aria-hidden>🍽️</span>
      {loading ? 'Finding something tasty…' : "I'm feeling hungry"}
    </button>
  );
}
