import { ExternalLink } from 'lucide-react';
import type { AffiliateProduct } from '../backend';

interface ProductCardProps {
  product: AffiliateProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const hasImage = product.imageUrl && product.imageUrl.trim() !== '';

  return (
    <article className="group bg-card border border-border overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden bg-secondary aspect-[4/5]">
        {hasImage ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
            }}
          />
        ) : null}
        {/* Fallback placeholder */}
        <div className={`absolute inset-0 flex items-center justify-center bg-secondary ${hasImage ? 'hidden' : ''}`}>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-rose/20 flex items-center justify-center mx-auto mb-2">
              <span className="font-display text-2xl font-bold text-rose">A</span>
            </div>
            <p className="font-body text-xs text-muted-foreground tracking-wide">No image</p>
          </div>
        </div>
        {/* Price badge */}
        {product.price && (
          <div className="absolute top-3 right-3 bg-ink-dark/80 text-cream-light font-body text-xs tracking-wide px-2.5 py-1 backdrop-blur-sm">
            {product.price}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-xl font-semibold text-foreground mb-2 leading-tight line-clamp-2">
          {product.name}
        </h3>
        {product.description && (
          <p className="font-body text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4 flex-1">
            {product.description}
          </p>
        )}
        <a
          href={product.affiliateLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center justify-center gap-2 bg-rose text-cream-light font-body text-xs tracking-widest uppercase px-5 py-2.5 hover:bg-rose-dark transition-all duration-300 w-full"
        >
          Shop Now
          <ExternalLink size={12} />
        </a>
      </div>
    </article>
  );
}
