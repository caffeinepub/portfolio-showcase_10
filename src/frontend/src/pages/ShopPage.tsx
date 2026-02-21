import { useGetAllProducts } from '../hooks/useQueries';
import ProductCard from '../components/ProductCard';
import ShoppingCart from '../components/ShoppingCart';
import { Skeleton } from '@/components/ui/skeleton';
import { ShoppingBag } from 'lucide-react';

export default function ShopPage() {
  const { data: products, isLoading } = useGetAllProducts();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingBag className="h-8 w-8 text-accent-foreground" />
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Shop Prints
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Purchase high-quality prints and digital downloads of our photography
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Products */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="w-full aspect-square rounded-lg" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            ) : products && products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground text-lg">
                  No products available yet. Check back soon!
                </p>
              </div>
            )}
          </div>

          {/* Shopping Cart */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <ShoppingCart />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
