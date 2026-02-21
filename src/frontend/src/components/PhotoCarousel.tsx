import { useState } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Photo } from '../backend';
import { Heart, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLikePhoto } from '../hooks/useQueries';
import { toast } from 'sonner';
import PhotoZoomModal from './PhotoZoomModal';

interface PhotoCarouselProps {
  photos: Photo[];
}

export default function PhotoCarousel({ photos }: PhotoCarouselProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [zoomedPhoto, setZoomedPhoto] = useState<Photo | null>(null);
  const likePhoto = useLikePhoto();

  const currentPhoto = photos[selectedIndex];

  const handleLike = async () => {
    if (!currentPhoto?.id || currentPhoto.id.startsWith('static-')) {
      toast.error('Cannot like this photo');
      return;
    }

    try {
      await likePhoto.mutateAsync(currentPhoto.id);
      toast.success('Photo liked!');
    } catch (error: any) {
      if (error.message?.includes('already liked')) {
        toast.error('You have already liked this photo');
      } else {
        toast.error('Failed to like photo');
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Main Image */}
      <div className="relative bg-muted rounded-lg overflow-hidden">
        <img
          src={currentPhoto.imageRef.getDirectURL()}
          alt={currentPhoto.title}
          className="w-full aspect-video object-contain"
          draggable="false"
          onContextMenu={(e) => e.preventDefault()}
          style={{ userSelect: 'none' }}
        />
        
        {/* Overlay Controls */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
          <div className="flex items-end justify-between">
            <div className="flex-1">
              <h3 className="text-white text-2xl font-serif font-semibold mb-2">
                {currentPhoto.title}
              </h3>
              {currentPhoto.description && (
                <p className="text-white/80 text-sm">{currentPhoto.description}</p>
              )}
            </div>
            <div className="flex gap-2">
              <Button
                size="icon"
                variant="secondary"
                onClick={() => setZoomedPhoto(currentPhoto)}
                className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm"
              >
                <ZoomIn className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                variant="secondary"
                onClick={handleLike}
                disabled={likePhoto.isPending || currentPhoto.id.startsWith('static-')}
                className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm"
              >
                <Heart className="h-5 w-5" />
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4 text-white/70 text-sm">
            <Heart className="h-4 w-4" />
            <span>{Number(currentPhoto.likes)} likes</span>
          </div>
        </div>
      </div>

      {/* Thumbnail Carousel */}
      <Carousel className="w-full">
        <CarouselContent className="-ml-4">
          {photos.map((photo, index) => (
            <CarouselItem key={photo.id} className="pl-4 basis-1/3 md:basis-1/5 lg:basis-1/6">
              <button
                onClick={() => setSelectedIndex(index)}
                className={`relative w-full aspect-square rounded-lg overflow-hidden transition-all ${
                  index === selectedIndex
                    ? 'ring-2 ring-foreground ring-offset-2 ring-offset-background'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={photo.imageRef.getDirectURL()}
                  alt={photo.title}
                  className="w-full h-full object-cover"
                  draggable="false"
                  onContextMenu={(e) => e.preventDefault()}
                />
              </button>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>

      {/* Zoom Modal */}
      {zoomedPhoto && (
        <PhotoZoomModal
          image={{
            src: zoomedPhoto.imageRef.getDirectURL(),
            title: zoomedPhoto.title,
            category: zoomedPhoto.category,
            id: zoomedPhoto.id,
          }}
          onClose={() => setZoomedPhoto(null)}
        />
      )}
    </div>
  );
}
