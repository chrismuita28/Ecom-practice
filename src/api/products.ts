import type { Product } from '../types';

export interface FetchProductsOptions {
  simulateFailure?: boolean;
}

/**
 * Загружает каталог из статического /products.json
 * Бросает Error — обработка ошибки на стороне вызывающего.
 */
export async function fetchProducts(
  options: FetchProductsOptions = {},
): Promise<Product[]> {
  if (options.simulateFailure) {
    await delay(300);
    throw new Error('Имитация сбоя сети');
  }

  const response = await fetch('/products.json');

  if (!response.ok) {
    throw new Error(`Не удалось загрузить товары: ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isProductLike)) {
    throw new Error('Некорректный формат данных каталога');
  }
  return data;
}

function isProductLike(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) return false;
  const p = value as Record<string, unknown>;
  return (
    typeof p.id === 'number' &&
    typeof p.title === 'string' &&
    typeof p.price === 'number' &&
    typeof p.category === 'string' &&
    typeof p.image === 'string' &&
    typeof p.description === 'string'
  );
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
