import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchProducts, type FetchProductsOptions } from '../api/products';
import type { Product } from '../types';

export type ProductsStatus = 'loading' | 'success' | 'error';

export interface ProductsState {
  status: ProductsStatus;
  products: Product[];
  error: string | null;
}

/**
 * Загрузка каталога как небольшой state machine:
 * loading -> success | error, retry -> снова loading.
 */
export function useProducts(options: FetchProductsOptions = {}) {
  const { simulateFailure } = options;

  const [state, setState] = useState<ProductsState>({
    status: 'loading',
    products: [],
    error: null,
  });

  const requestIdRef = useRef(0);
  const simulateFailureRef = useRef(simulateFailure);
  useEffect(() => {
    simulateFailureRef.current = simulateFailure;
  }, [simulateFailure]);

  const startRequest = useCallback((simulateFailureOverride?: boolean) => {
    const requestId = ++requestIdRef.current;

    const fail =
      simulateFailureOverride ?? simulateFailureRef.current;

    fetchProducts({ simulateFailure: fail })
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

  const retry = useCallback(
    (simulateFailureOverride?: boolean) => {
      setState((prev) => ({
        status: 'loading',
        products: prev.products,
        error: null,
      }));
      startRequest(simulateFailureOverride);
    },
    [startRequest],
  );

  useEffect(() => {
    startRequest();
  }, [startRequest]);

  return { ...state, retry };
}
