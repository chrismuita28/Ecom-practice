/** Карточка-скелетон для состояния загрузки. */
export function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton-card__image skeleton-shimmer" />
      <div className="skeleton-card__body">
        <div className="skeleton-card__title skeleton-shimmer" />
        <div className="skeleton-card__price skeleton-shimmer" />
      </div>
    </div>
  );
}
