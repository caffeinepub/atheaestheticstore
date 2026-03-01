import { useGetAllAffiliateProducts } from '../hooks/useQueries';
import ProductCard from './ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { SiPinterest } from 'react-icons/si';

export default function ProductsGrid() {
  const { data: products, isLoading, isError } = useGetAllAffiliateProducts();

  return (
    <section id="products" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.35em] uppercase text-rose mb-3">
            Handpicked for You
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-4">
            Curated Finds
          </h2>
          <div className="w-16 h-px bg-rose mx-auto" />
        </div>

        {/* Loading state */}
        {isLoading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-3">
                <Skeleton className="aspect-[4/5] w-full" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-9 w-full" />
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {isError && (
          <div className="text-center py-16">
            <p className="font-body text-muted-foreground">
              Something went wrong loading products. Please try again.
            </p>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !isError && (!products || products.length === 0) && (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-rose/10 flex items-center justify-center mx-auto mb-6">
              <SiPinterest size={32} className="text-rose" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
              No products yet
            </h3>
            <p className="font-body text-muted-foreground max-w-sm mx-auto">
              Check back soon — curated finds are on their way. Follow on Pinterest for the latest.
            </p>
            <a
              href="https://www.pinterest.com/attheaestheticstore"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 bg-rose text-cream-light font-body text-xs tracking-widest uppercase px-6 py-3 hover:bg-rose-dark transition-all duration-300"
            >
              <SiPinterest size={14} />
              Visit Pinterest
            </a>
          </div>
        )}

        {/* Products grid */}
        {!isLoading && !isError && products && products.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
