import { useState } from 'react';
import { useIsCallerAdmin, useGetAllAffiliateProducts, useCreateAffiliateProduct } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import AccessDeniedScreen from '../components/AccessDeniedScreen';
import AdminProductCard from '../components/AdminProductCard';
import ProductForm from '../components/ProductForm';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from 'sonner';

export default function Admin() {
  const { identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const { data: products, isLoading: productsLoading } = useGetAllAffiliateProducts();
  const createMutation = useCreateAffiliateProduct();
  const [showAddForm, setShowAddForm] = useState(false);

  const isAuthenticated = !!identity;

  // Not logged in
  if (!isAuthenticated) {
    return <AccessDeniedScreen />;
  }

  // Loading admin check
  if (adminLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Skeleton className="h-10 w-48 mb-8" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[4/5]" />
          ))}
        </div>
      </div>
    );
  }

  // Not admin
  if (!isAdmin) {
    return <AccessDeniedScreen />;
  }

  const handleCreate = async (values: {
    name: string;
    description: string;
    price: string;
    imageUrl: string;
    affiliateLink: string;
  }) => {
    try {
      await createMutation.mutateAsync(values);
      toast.success('Product added successfully');
      setShowAddForm(false);
    } catch {
      toast.error('Failed to add product');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Admin header */}
      <div className="bg-ink-dark text-cream-light py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-rose-light/70 mb-2">
            Admin Panel
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Manage Products
          </h1>
          <p className="font-body text-sm text-cream-dark/60 mt-2">
            Add, edit, or remove affiliate products from your store.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Add product section */}
        <div className="mb-10 border border-border bg-card shadow-card">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="w-full flex items-center justify-between p-5 text-left hover:bg-secondary/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-rose/10 flex items-center justify-center">
                <Plus size={16} className="text-rose" />
              </div>
              <span className="font-display text-xl font-semibold text-foreground">
                Add New Product
              </span>
            </div>
            {showAddForm ? (
              <ChevronUp size={18} className="text-muted-foreground" />
            ) : (
              <ChevronDown size={18} className="text-muted-foreground" />
            )}
          </button>

          {showAddForm && (
            <div className="border-t border-border p-5">
              <ProductForm
                onSubmit={handleCreate}
                onCancel={() => setShowAddForm(false)}
                submitLabel="Add Product"
                isLoading={createMutation.isPending}
              />
            </div>
          )}
        </div>

        {/* Products count */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            All Products
            {products && (
              <span className="font-body text-sm font-normal text-muted-foreground ml-3">
                ({products.length} {products.length === 1 ? 'item' : 'items'})
              </span>
            )}
          </h2>
        </div>

        {/* Loading */}
        {productsLoading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[4/5]" />
            ))}
          </div>
        )}

        {/* Empty */}
        {!productsLoading && (!products || products.length === 0) && (
          <div className="text-center py-16 border border-dashed border-border">
            <p className="font-body text-muted-foreground mb-2">No products yet.</p>
            <p className="font-body text-sm text-muted-foreground">
              Use the form above to add your first affiliate product.
            </p>
          </div>
        )}

        {/* Products grid */}
        {!productsLoading && products && products.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <AdminProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
