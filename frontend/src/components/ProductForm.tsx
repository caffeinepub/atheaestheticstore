import { useState, useEffect } from 'react';
import type { AffiliateProduct } from '../backend';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface ProductFormValues {
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  affiliateLink: string;
}

interface ProductFormProps {
  initialValues?: Partial<AffiliateProduct>;
  onSubmit: (values: ProductFormValues) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
  isLoading?: boolean;
}

const emptyForm: ProductFormValues = {
  name: '',
  description: '',
  price: '',
  imageUrl: '',
  affiliateLink: '',
};

export default function ProductForm({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = 'Add Product',
  isLoading = false,
}: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>(emptyForm);
  const [errors, setErrors] = useState<Partial<ProductFormValues>>({});

  useEffect(() => {
    if (initialValues) {
      setValues({
        name: initialValues.name ?? '',
        description: initialValues.description ?? '',
        price: initialValues.price ?? '',
        imageUrl: initialValues.imageUrl ?? '',
        affiliateLink: initialValues.affiliateLink ?? '',
      });
    }
  }, [initialValues]);

  const validate = (): boolean => {
    const newErrors: Partial<ProductFormValues> = {};
    if (!values.name.trim()) newErrors.name = 'Product name is required';
    if (!values.affiliateLink.trim()) newErrors.affiliateLink = 'Affiliate link is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(values);
    if (!initialValues) {
      setValues(emptyForm);
    }
  };

  const handleChange = (field: keyof ProductFormValues) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" className="font-body text-xs tracking-wide uppercase text-muted-foreground">
            Product Name *
          </Label>
          <Input
            id="name"
            value={values.name}
            onChange={handleChange('name')}
            placeholder="e.g. Aesthetic Wall Art"
            className={errors.name ? 'border-destructive' : ''}
          />
          {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="price" className="font-body text-xs tracking-wide uppercase text-muted-foreground">
            Price / Label
          </Label>
          <Input
            id="price"
            value={values.price}
            onChange={handleChange('price')}
            placeholder="e.g. $29.99 or From $15"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description" className="font-body text-xs tracking-wide uppercase text-muted-foreground">
          Description
        </Label>
        <Textarea
          id="description"
          value={values.description}
          onChange={handleChange('description')}
          placeholder="Short description of the product..."
          rows={3}
          className="resize-none"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="imageUrl" className="font-body text-xs tracking-wide uppercase text-muted-foreground">
          Image URL
        </Label>
        <Input
          id="imageUrl"
          value={values.imageUrl}
          onChange={handleChange('imageUrl')}
          placeholder="https://example.com/image.jpg"
          type="url"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="affiliateLink" className="font-body text-xs tracking-wide uppercase text-muted-foreground">
          Affiliate Link *
        </Label>
        <Input
          id="affiliateLink"
          value={values.affiliateLink}
          onChange={handleChange('affiliateLink')}
          placeholder="https://affiliate.link/product"
          type="url"
          className={errors.affiliateLink ? 'border-destructive' : ''}
        />
        {errors.affiliateLink && <p className="text-xs text-destructive">{errors.affiliateLink}</p>}
      </div>

      <div className="flex items-center gap-3 pt-2">
        <Button
          type="submit"
          disabled={isLoading}
          className="bg-rose text-cream-light hover:bg-rose-dark font-body text-xs tracking-widest uppercase px-6 rounded-none"
        >
          {isLoading && <Loader2 size={14} className="mr-2 animate-spin" />}
          {submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isLoading}
            className="font-body text-xs tracking-widest uppercase rounded-none"
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
