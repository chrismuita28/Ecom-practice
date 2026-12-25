import type { Product } from '../types';

/**
 * Чистая функция фильтрации: товар подходит, если его название содержит
 * запрос как подстроку. Регистр и края запроса не учитываются.
 * Пустой/пробельный запрос возвращает весь каталог.
 */
export function filterProducts(
  products: Product[],
  query: string,
): Product[] {
  const normalized = query.trim().toLowerCase();
  if (normalized === '') return products;

  return products.filter((product) =>
    product.title.toLowerCase().includes(normalized),
  );
}
