import { describe, expect, it } from 'vitest';
import type { Product } from '../types';
import { filterProducts } from './filterProducts';

const catalog: Product[] = [
  {
    id: 1,
    title: 'Смарт-часы X100',
    price: 7490,
    category: 'Гаджеты',
    image: '',
    description: '',
  },
  {
    id: 2,
    title: 'Беспроводные наушники AirBeat',
    price: 4990,
    category: 'Аудио',
    image: '',
    description: '',
  },
  {
    id: 3,
    title: 'Кофемашина Compacto',
    price: 24990,
    category: 'Кухня',
    image: '',
    description: '',
  },
];

describe('filterProducts', () => {
  it('пустой запрос возвращает весь каталог', () => {
    expect(filterProducts(catalog, '')).toHaveLength(3);
  });

  it('запрос из одних пробелов возвращает весь каталог', () => {
    expect(filterProducts(catalog, '   ')).toHaveLength(3);
  });

  it('ищет по подстроке без учёта регистра', () => {
    const result = filterProducts(catalog, 'НАУШНИКИ');
    expect(result.map((p) => p.id)).toEqual([2]);
  });

  it('обрезает пробелы по краям запроса', () => {
    expect(filterProducts(catalog, '  часы ')).toHaveLength(1);
  });

  it('частичное совпадение внутри названия', () => {
    expect(filterProducts(catalog, 'ompact')).toHaveLength(1);
  });

  it('нет совпадений — пустой массив', () => {
    expect(filterProducts(catalog, 'ноутбук')).toEqual([]);
  });

  it('исходный каталог не мутируется', () => {
    filterProducts(catalog, 'часы');
    expect(catalog).toHaveLength(3);
  });

  it('латиница ищется наравне с кириллицей', () => {
    const result = filterProducts(catalog, 'airbeat');
    expect(result.map((p) => p.id)).toEqual([2]);
  });
});
