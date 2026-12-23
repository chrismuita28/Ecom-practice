import { CartIcon, LogoIcon, SearchIcon } from './Icons';

interface HeaderProps {
  query: string;
  onQueryChange: (query: string) => void;
  cartCount: number;
}

export function Header({ query, onQueryChange, cartCount }: HeaderProps) {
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
        <button className="header__cart" type="button" aria-label="Корзина">
          <CartIcon />
          <span className="header__cart-badge">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
