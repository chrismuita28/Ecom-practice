import { useContext } from 'react';
import { CartContext, type CartContextValue } from './CartContext';

export function useCart(): CartContextValue {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error('useCart должен вызываться внутри CartProvider');
  }
  return cart;
}
