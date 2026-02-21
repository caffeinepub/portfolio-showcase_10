import { useGetAllGearReviews, useIsCallerAdmin } from '../hooks/useQueries';
import GearReviewCard from '../components/GearReviewCard';
import AdminGearReviewForm from '../components/AdminGearReviewForm';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function GearsReviewPage() {
  const { data: gearReviews, isLoading } = useGetAllGearReviews();
  const { data: isAdmin } = useIsCallerAdmin();
  const [showAddForm, setShowAddForm] = useState(false);

  // Static gear images for initial display
  const staticGears = [
    {
      id: 'static-1',
      name: 'Professional Camera Body',
      description: 'High-resolution full-frame camera perfect for professional photography. Excellent low-light performance and fast autofocus.',
      imageRef: { getDirectURL: () => '/assets/generated/gear-camera.dim_500x500.png' } as any,
      affiliateLink: 'https://example.com/camera',
    },
    {
      id: 'static-2',
      name: 'Premium Lens Collection',
      description: 'Versatile zoom lens with exceptional sharpness and beautiful bokeh. A must-have for portrait and wedding photography.',
      imageRef: { getDirectURL: () => '/assets/generated/gear-lens.dim_500x500.png' } as any,
      affiliateLink: 'https://example.com/lens',
    },
    {
      id: 'static-3',
      name: 'Professional Lighting Kit',
      description: 'Complete lighting setup including tripod and accessories. Essential for studio and on-location shoots.',
      imageRef: { getDirectURL: () => '/assets/generated/gear-equipment.dim_500x500.png' } as any,
      affiliateLink: 'https://example.com/equipment',
    },
  ];

  const allGears = [...staticGears, ...(gearReviews || [])];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                Gear Reviews
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl">
                Discover the photography equipment and gear I use to create stunning images. 
                Honest reviews and affiliate recommendations.
              </p>
            </div>
            {isAdmin && (
              <Button onClick={() => setShowAddForm(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Add Gear
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="w-full aspect-square rounded-lg" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allGears.map((gear) => (
              <GearReviewCard key={gear.id} gear={gear} isAdmin={isAdmin || false} />
            ))}
          </div>
        )}
      </div>

      {/* Add Gear Form Modal */}
      {showAddForm && (
        <AdminGearReviewForm onClose={() => setShowAddForm(false)} />
      )}
    </div>
  );
}
