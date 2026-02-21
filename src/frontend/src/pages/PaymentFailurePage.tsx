import { useNavigate } from '@tanstack/react-router';
import { XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PaymentFailurePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="inline-flex items-center justify-center p-4 bg-destructive/10 rounded-full mb-6">
          <XCircle className="h-16 w-16 text-destructive" />
        </div>
        <h1 className="font-serif text-3xl font-bold mb-4 text-foreground">
          Payment Cancelled
        </h1>
        <p className="text-muted-foreground mb-8">
          Your payment was cancelled. Your cart items have been preserved. You can try again when you're ready.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={() => navigate({ to: '/shop' })} variant="outline">
            Return to Shop
          </Button>
          <Button onClick={() => navigate({ to: '/' })}>
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
