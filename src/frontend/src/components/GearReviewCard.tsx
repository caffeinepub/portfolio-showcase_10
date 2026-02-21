import { GearReview } from '../backend';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface GearReviewCardProps {
  gear: GearReview;
  isAdmin: boolean;
}

export default function GearReviewCard({ gear }: GearReviewCardProps) {
  return (
    <div className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow">
      <div className="aspect-square bg-muted">
        <img
          src={gear.imageRef.getDirectURL()}
          alt={gear.name}
          className="w-full h-full object-cover"
          draggable="false"
          onContextMenu={(e) => e.preventDefault()}
          style={{ userSelect: 'none' }}
        />
      </div>
      <div className="p-6">
        <h3 className="font-serif text-xl font-semibold mb-2 text-foreground">
          {gear.name}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
          {gear.description}
        </p>
        <Button
          asChild
          className="w-full gap-2"
        >
          <a
            href={gear.affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink className="h-4 w-4" />
            View Product
          </a>
        </Button>
      </div>
    </div>
  );
}
