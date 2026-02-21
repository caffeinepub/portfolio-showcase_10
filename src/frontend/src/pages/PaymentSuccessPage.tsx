import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '../hooks/useCartStore';

export default function PaymentSuccessPage() {
  const navigate = useNavigate();
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="inline-flex items-center justify-center p-4 bg-green-500/10 rounded-full mb-6">
          <CheckCircle className="h-16 w-16 text-green-500" />
        </div>
        <h1 className="font-serif text-3xl font-bold mb-4 text-foreground">
          Payment Successful!
        </h1>
        <p className="text-muted-foreground mb-8">
          Thank you for your purchase. You will receive an email confirmation shortly with details about your order.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={() => navigate({ to: '/shop' })} variant="outline">
            Continue Shopping
          </Button>
          <Button onClick={() => navigate({ to: '/' })}>
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
