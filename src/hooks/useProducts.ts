import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchProducts } from '../api/products';
import type { Product } from '../types';

export type ProductsStatus = 'loading' | 'success' | 'error';

interface ProductsState {
  status: ProductsStatus;
  products: Product[];
  error: string | null;
}

/**
 * Загрузка каталога как небольшой state machine:
 * loading -> success | error, load() -> снова loading.
 */
export function useProducts() {
  const [state, setState] = useState<ProductsState>({
    status: 'loading',
    products: [],
    error: null,
  });

  const requestIdRef = useRef(0);

  const startFetch = useCallback((simulateFailure: boolean) => {
    const requestId = ++requestIdRef.current;

    fetchProducts({ simulateFailure })
      .then((products) => {
        if (requestId !== requestIdRef.current) return;
        setState({ status: 'success', products, error: null });
      })
      .catch((error: unknown) => {
        if (requestId !== requestIdRef.current) return;
        const message =
          error instanceof Error ? error.message : 'Неизвестная ошибка';
        setState((prev) => ({
          status: 'error',
          products: prev.products,
          error: message,
        }));
      });
  }, []);

  const load = useCallback(
    (simulateFailure: boolean) => {
      setState((prev) => ({
        status: 'loading',
        products: prev.products,
        error: null,
      }));
      startFetch(simulateFailure);
    },
    [startFetch],
  );

  useEffect(() => {
    startFetch(false);
  }, [startFetch]);

  return { ...state, load };
}
