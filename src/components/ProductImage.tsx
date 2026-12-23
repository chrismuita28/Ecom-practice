import { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
}

/**
 * Изображение товара с фолбэком: если URL не загрузился,
 * показываем серый блок с первой буквой названия.
 */
export function ProductImage({ src, alt }: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="product-image-fallback" role="img" aria-label={alt}>
        {alt.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      className="product-card__image"
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
