import { useEffect } from 'react';
import { FocusTrap } from 'focus-trap-react';
import type { Product } from '../types';
import { formatPrice } from '../lib/formatPrice';
import { useCart } from '../cart/CartContext';
import { CloseIcon } from './Icons';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

/**
 * Модальное окно товара.
 */
export function ProductModal({ product, onClose }: ProductModalProps) {
  const { add } = useCart();
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handleOverlayClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget) onClose();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') onClose();
  };

  return (
    <div className="modal-overlay" onMouseDown={handleOverlayClick}>
      <FocusTrap focusTrapOptions={{ escapeDeactivates: false }}>
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          onKeyDown={handleKeyDown}
        >
          <button
            className="modal__close"
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
          >
            <CloseIcon />
          </button>

          <div className="modal__image-wrap">
            <img
              className="modal__image"
              src={product.image}
              alt={product.title}
              onError={(event) => {
                event.currentTarget.style.display = 'none';
                event.currentTarget.parentElement
                  ?.querySelector('.modal__image-fallback')
                  ?.classList.remove('modal__image-fallback--hidden');
              }}
            />
            <div className="modal__image-fallback modal__image-fallback--hidden">
              {product.title.charAt(0).toUpperCase()}
            </div>
          </div>

          <div className="modal__info">
            <h2 id="product-modal-title" className="modal__title">
              {product.title}
            </h2>
            <span className="modal__category">{product.category}</span>
            <p className="modal__description">{product.description}</p>
            <p className="modal__price">{formatPrice(product.price)}</p>
            <button
              className="button button--primary modal__buy"
              type="button"
              onClick={() => {
                add(product.id);
                onClose();
              }}
            >
              Купить
            </button>
          </div>
        </div>
      </FocusTrap>
    </div>
  );
}
