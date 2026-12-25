import { SearchIcon } from './Icons';

/** Экран «Ничего не найдено». */
export function EmptyState() {
  return (
    <div className="status-view">
      <div className="status-view__icon">
        <SearchIcon className="status-view__search-icon" />
      </div>
      <h2 className="status-view__title">Ничего не найдено</h2>
      <p className="status-view__hint">Попробуйте изменить запрос</p>
    </div>
  );
}
