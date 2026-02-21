import { useEffect, useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X, ZoomIn, ZoomOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PhotoZoomModalProps {
  image: {
    src: string;
    title: string;
    category: string;
    id?: string;
  };
  onClose: () => void;
}

export default function PhotoZoomModal({ image, onClose }: PhotoZoomModalProps) {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 1));

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 overflow-hidden">
        <div className="relative w-full h-full bg-black">
          {/* Controls */}
          <div className="absolute top-4 right-4 z-10 flex gap-2">
            <Button
              size="icon"
              variant="secondary"
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              className="bg-black/50 hover:bg-black/70 text-white"
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              onClick={handleZoomIn}
              disabled={zoom >= 3}
              className="bg-black/50 hover:bg-black/70 text-white"
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              onClick={onClose}
              className="bg-black/50 hover:bg-black/70 text-white"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Image */}
          <div className="w-full h-[90vh] flex items-center justify-center overflow-auto p-8">
            <img
              src={image.src}
              alt={image.title}
              className="max-w-full max-h-full object-contain transition-transform duration-300"
              style={{ transform: `scale(${zoom})`, userSelect: 'none' }}
              draggable="false"
              onContextMenu={(e) => e.preventDefault()}
            />
          </div>

          {/* Info */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <h3 className="text-white text-xl font-serif font-semibold">{image.title}</h3>
            <p className="text-white/70 text-sm capitalize">{image.category}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
