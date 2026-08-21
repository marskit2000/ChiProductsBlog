import { useMemo } from 'react';
import { getProductImage, getBlogImage } from '../utils/image';

type FallbackImageProps = {
  src: string;
  alt: string;
  title: string;
  category: string;
  type: 'product' | 'blog';
  className?: string;
};

export function FallbackImage({
  src,
  alt,
  title,
  category,
  type,
  className,
}: FallbackImageProps) {
  const fallback = useMemo(() => {
    return type === 'product'
      ? getProductImage(title, category)
      : getBlogImage(title, category);
  }, [title, category, type]);

  return <img src={src || fallback} alt={alt} className={className} loading="lazy" />;
}
