import { Product } from '../backend';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '../hooks/useCartStore';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      description: product.description,
      price: Number(product.price),
      imageUrl: product.imageRef.getDirectURL(),
      quantity: 1,
    });
    toast.success('Added to cart!');
  };

  return (
    <div className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow">
      <div className="aspect-square bg-muted relative">
        <img
          src={product.imageRef.getDirectURL()}
          alt={product.title}
          className="w-full h-full object-cover"
          draggable="false"
          onContextMenu={(e) => e.preventDefault()}
          style={{ userSelect: 'none' }}
        />
        <div className="absolute top-3 right-3">
          <Badge variant={product.isDigitalDownload ? 'default' : 'secondary'}>
            {product.isDigitalDownload ? 'Digital' : 'Print'}
          </Badge>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-serif text-lg font-semibold mb-2 text-foreground">
          {product.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-foreground">
            ${(Number(product.price) / 100).toFixed(2)}
          </span>
          <Button onClick={handleAddToCart} size="sm" className="gap-2">
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
