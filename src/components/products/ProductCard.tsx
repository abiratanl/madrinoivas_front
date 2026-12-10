import { Link } from 'react-router-dom';
import { ShoppingBag, Tag, Star } from 'lucide-react';
import type { Product } from '@/services/productService';

interface ProductCardProps {
  product: Product;
  detailPath?: string;
}

const PLACEHOLDER_IMAGE = 'https://placehold.co/400x600/f3f4f6/a3a3a3?text=Sem+Foto';

export function ProductCard({ product, detailPath = '/auth/login' }: ProductCardProps) {
  // The public list endpoint flattens the main image to `image_url`; the
  // `images` array only exists on the product detail endpoint.
  const imageUrl =
    product.image_url ||
    (product.images && product.images.length > 0
      ? product.images[0].url_thumb || product.images[0].url
      : undefined) ||
    PLACEHOLDER_IMAGE;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-gray-100">
      <div className="aspect-[3/4] w-full overflow-hidden bg-gray-200 relative">
        <img
          src={imageUrl}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.is_featured && (
            <span className="bg-amber-400 text-amber-900 text-[10px] font-bold px-2 py-1 rounded shadow-sm uppercase tracking-wide flex items-center gap-1">
              <Star className="w-3 h-3" aria-hidden="true" />
              Destaque
            </span>
          )}
          {product.status === 'rented' && (
            <span className="bg-rose-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm uppercase tracking-wide">
              Alugado
            </span>
          )}
        </div>

        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link
            to={detailPath}
            className="p-3 rounded-full bg-white/90 backdrop-blur-sm text-gray-900 shadow-lg hover:bg-white hover:shadow-xl transition-all"
            aria-label={`Ver detalhes de ${product.name}`}
          >
            <ShoppingBag className="w-5 h-5" />
          </Link>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-gray-400 uppercase flex items-center gap-1">
            <Tag className="w-3 h-3" aria-hidden="true" />
            Ref: {product.code}
          </span>
          {product.size && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded border border-gray-200">
              Tam: {product.size}
            </span>
          )}
        </div>

        <h3 className="mb-1 text-lg font-bold text-gray-800 line-clamp-1" title={product.name}>
          {product.name}
        </h3>

        <div className="flex-grow"></div>

        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-end">
          <Link
            to={detailPath}
            className="h-10 w-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-colors"
            aria-label={`Ver detalhes de ${product.name}`}
          >
            <ShoppingBag className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
