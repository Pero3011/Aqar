export function LoadingState({ message = "Loading..." }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-8 flex flex-col items-center justify-center gap-3 text-center">
      <div className="w-7 h-7 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      <p className="text-xs font-medium text-subText">{message}</p>
    </div>
  );
}

export function ErrorState({
  message = "Something went wrong while loading data.",
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="bg-white rounded-2xl border border-rose-200 p-6 flex flex-col items-center justify-center gap-3 text-center"
    >
      <p className="text-sm font-semibold text-rose-700">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-tertiary transition-colors"
        >
          Retry
        </button>
      )}
    </div>
  );
}
