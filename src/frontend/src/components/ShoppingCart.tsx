import { useCartStore } from '../hooks/useCartStore';
import { Button } from '@/components/ui/button';
import { Trash2, ShoppingCart as CartIcon } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { useCreateCheckoutSession } from '../hooks/useQueries';
import { toast } from 'sonner';
import StripeSetupModal from './StripeSetupModal';

export default function ShoppingCart() {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore();
  const createCheckoutSession = useCreateCheckoutSession();

  const handleCheckout = async () => {
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    try {
      const shoppingItems = items.map((item) => ({
        productName: item.title,
        productDescription: item.description,
        priceInCents: BigInt(item.price),
        quantity: BigInt(item.quantity),
        currency: 'usd',
      }));

      const session = await createCheckoutSession.mutateAsync(shoppingItems);
      
      if (!session?.url) {
        throw new Error('Stripe session missing url');
      }

      window.location.href = session.url;
    } catch (error: any) {
      console.error('Checkout error:', error);
      toast.error(error.message || 'Failed to create checkout session');
    }
  };

  return (
    <>
      <StripeSetupModal />
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-2 mb-6">
          <CartIcon className="h-5 w-5" />
          <h2 className="font-serif text-xl font-semibold text-foreground">
            Shopping Cart
          </h2>
        </div>

        {items.length === 0 ? (
          <p className="text-muted-foreground text-sm text-center py-8">
            Your cart is empty
          </p>
        ) : (
          <>
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 pb-4 border-b border-border">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded"
                    draggable="false"
                    onContextMenu={(e) => e.preventDefault()}
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm text-foreground truncate">
                      {item.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      ${(item.price / 100).toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="w-6 h-6 rounded border border-border hover:bg-accent text-xs"
                      >
                        -
                      </button>
                      <span className="text-xs">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded border border-border hover:bg-accent text-xs"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto text-destructive hover:text-destructive/80"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Total:</span>
                <span>${(getTotalPrice() / 100).toFixed(2)}</span>
              </div>
              <Button
                onClick={handleCheckout}
                disabled={createCheckoutSession.isPending}
                className="w-full"
              >
                {createCheckoutSession.isPending ? 'Processing...' : 'Checkout'}
              </Button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
