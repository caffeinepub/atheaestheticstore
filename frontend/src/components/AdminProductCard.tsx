import { useState } from 'react';
import { Pencil, Trash2, X } from 'lucide-react';
import type { AffiliateProduct } from '../backend';
import { useUpdateAffiliateProduct, useDeleteAffiliateProduct } from '../hooks/useQueries';
import ProductForm from './ProductForm';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';

interface AdminProductCardProps {
  product: AffiliateProduct;
}

export default function AdminProductCard({ product }: AdminProductCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const updateMutation = useUpdateAffiliateProduct();
  const deleteMutation = useDeleteAffiliateProduct();

  const hasImage = product.imageUrl && product.imageUrl.trim() !== '';

  const handleUpdate = async (values: {
    name: string;
    description: string;
    price: string;
    imageUrl: string;
    affiliateLink: string;
  }) => {
    try {
      await updateMutation.mutateAsync({ id: product.id, ...values });
      toast.success('Product updated successfully');
      setIsEditing(false);
    } catch {
      toast.error('Failed to update product');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(product.id);
      toast.success('Product deleted');
    } catch {
      toast.error('Failed to delete product');
    }
  };

  if (isEditing) {
    return (
      <div className="bg-card border border-rose/30 p-5 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-display text-lg font-semibold text-foreground">Edit Product</h4>
          <button
            onClick={() => setIsEditing(false)}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={16} />
          </button>
        </div>
        <ProductForm
          initialValues={product}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
          submitLabel="Save Changes"
          isLoading={updateMutation.isPending}
        />
      </div>
    );
  }

  return (
    <article className="bg-card border border-border overflow-hidden shadow-card flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden bg-secondary aspect-[4/5]">
        {hasImage ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-secondary">
            <span className="font-display text-3xl font-bold text-rose/40">A</span>
          </div>
        )}
        {product.price && (
          <div className="absolute top-2 right-2 bg-ink-dark/80 text-cream-light font-body text-xs px-2 py-0.5">
            {product.price}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-display text-lg font-semibold text-foreground mb-1 line-clamp-2">
          {product.name}
        </h3>
        {product.description && (
          <p className="font-body text-xs text-muted-foreground line-clamp-2 mb-3 flex-1">
            {product.description}
          </p>
        )}
        <p className="font-body text-xs text-muted-foreground truncate mb-4">
          🔗 {product.affiliateLink}
        </p>

        {/* Actions */}
        <div className="flex gap-2 mt-auto">
          <button
            onClick={() => setIsEditing(true)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 border border-foreground/20 text-foreground font-body text-xs tracking-wide uppercase py-2 hover:border-foreground/50 transition-colors"
          >
            <Pencil size={12} />
            Edit
          </button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button
                className="flex-1 inline-flex items-center justify-center gap-1.5 border border-destructive/30 text-destructive font-body text-xs tracking-wide uppercase py-2 hover:bg-destructive/5 transition-colors"
                disabled={deleteMutation.isPending}
              >
                <Trash2 size={12} />
                Delete
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle className="font-display text-xl">Delete Product?</AlertDialogTitle>
                <AlertDialogDescription className="font-body text-sm">
                  This will permanently delete <strong>{product.name}</strong>. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="font-body text-xs tracking-wide uppercase rounded-none">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90 font-body text-xs tracking-wide uppercase rounded-none"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </article>
  );
}
