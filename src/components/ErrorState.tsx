interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

/** Экран ошибки загрузки с кнопкой «Повторить». */
export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="status-view" role="alert">
      <div className="status-view__icon status-view__icon--error">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <line x1="12" y1="7.5" x2="12" y2="12.5" />
          <circle cx="12" cy="16.5" r="0.5" fill="currentColor" />
        </svg>
      </div>
      <h2 className="status-view__title">Не удалось загрузить товары</h2>
      <p className="status-view__hint">{message}</p>
      <button className="button button--primary" type="button" onClick={onRetry}>
        Повторить
      </button>
    </div>
  );
}
