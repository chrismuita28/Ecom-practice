import { createContext } from 'react';

export interface CartItem {
  id: number;
  qty: number;
}

export interface CartContextValue {
  items: CartItem[];
  add: (id: number) => void;
  clear: () => void;
  totalCount: number;
}

export const CartContext = createContext<CartContextValue | null>(null);
