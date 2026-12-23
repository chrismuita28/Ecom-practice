import { useState } from 'react';
import { CartIcon, LogoIcon, SearchIcon } from './Icons';
import { useCart } from '../cart/CartContext';
import { formatPrice } from '../lib/formatPrice';
import type { Product } from '../types';

interface HeaderProps {
  query: string;
  onQueryChange: (query: string) => void;
  catalog: Product[];
}

export function Header({ query, onQueryChange, catalog }: HeaderProps) {
  const { items, totalCount, clear } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const detailedItems = items.map((item) => {
    const product = catalog.find((p) => p.id === item.id);
    return { ...item, product };
  });

  const total = detailedItems.reduce(
    (sum, item) => sum + (item.product?.price ?? 0) * item.qty,
    0,
  );

  return (
    <header className="header">
      <div className="header__inner">
        <a className="header__logo" href="/">
          <LogoIcon className="header__logo-icon" />
          Каталог
        </a>
        <div className="header__search">
          <SearchIcon className="header__search-icon" />
          <input
            className="header__search-input"
            type="search"
            placeholder="Поиск по названию..."
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            aria-label="Поиск по названию товара"
          />
        </div>
        <div className="header__cart-wrap">
          <button
            className="header__cart"
            type="button"
            aria-label="Корзина"
            onClick={() => setIsCartOpen((open) => !open)}
          >
            <CartIcon />
            <span className="header__cart-badge">{totalCount}</span>
          </button>

          {isCartOpen && (
            <div className="cart-panel">
              {detailedItems.length === 0 ? (
                <p className="cart-panel__empty">Корзина пуста</p>
              ) : (
                <>
                  <ul className="cart-panel__list">
                    {detailedItems.map((item) => (
                      <li key={item.id} className="cart-panel__item">
                        <span className="cart-panel__title">
                          {item.product?.title ?? `Товар #${item.id}`}
                          {item.qty > 1 && ` × ${item.qty}`}
                        </span>
                        <span className="cart-panel__sum">
                          {formatPrice((item.product?.price ?? 0) * item.qty)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="cart-panel__footer">
                    <span className="cart-panel__total">
                      Итого: {formatPrice(total)}
                    </span>
                    <button
                      className="button button--secondary"
                      type="button"
                      onClick={clear}
                    >
                      Очистить
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
