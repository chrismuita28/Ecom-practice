import { useMemo, useState } from 'react';
import { EmptyState } from './components/EmptyState';
import { ErrorState } from './components/ErrorState';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { SkeletonCard } from './components/SkeletonCard';
import { useProducts } from './hooks/useProducts';
import { filterProducts } from './lib/filterProducts';
import { plural } from './lib/pluralize';
import type { Product } from './types';

const SKELETON_COUNT = 8;

export default function App() {
  const [query, setQuery] = useState('');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [simulateFailure, setSimulateFailure] = useState(false);

  const { status, products, error, load } = useProducts();

  const visibleProducts = useMemo(
    () => filterProducts(products, query),
    [products, query],
  );

  const isSearching = query.trim() !== '';

  /** Переключение имитации сбоя сразу перезапускает загрузку. */
  const toggleFailure = () => {
    const next = !simulateFailure;
    setSimulateFailure(next);
    load(next);
  };

  return (
    <div className="page">
      <Header
        query={query}
        onQueryChange={setQuery}
        catalog={products}
      />

      <main className="main">
        {status === 'loading' && (
          <section className="main__content" aria-label="Загрузка товаров">
            <h1 className="main__title">Каталог товаров</h1>
            <div className="product-grid">
              {Array.from({ length: SKELETON_COUNT }, (_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </section>
        )}

        {status === 'error' && (
          <ErrorState
            message={error ?? ''}
            onRetry={() => load(simulateFailure)}
          />
        )}

        {status === 'success' && (
          <section className="main__content">
            {!isSearching && (
              <div className="main__heading">
                <h1 className="main__title">Каталог товаров</h1>
                <span className="main__count">
                  {visibleProducts.length}{' '}
                  {plural(visibleProducts.length, 'товар', 'товара', 'товаров')}
                </span>
              </div>
            )}

            {visibleProducts.length > 0 ? (
              <div className="product-grid">
                {visibleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={setSelectedProduct}
                  />
                ))}
              </div>
            ) : (
              <EmptyState />
            )}
          </section>
        )}
      </main>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      <button
        className="dev-fail-toggle"
        type="button"
        onClick={toggleFailure}
        title="Dev: имитация сбоя загрузки. Включение перезапускает запрос с ошибкой."
      >
        {simulateFailure ? 'Сбой: вкл' : 'Сбой: выкл'}
      </button>
    </div>
  );
}
