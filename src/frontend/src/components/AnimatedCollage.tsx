import { useEffect, useRef, useState } from 'react';
import PhotoZoomModal from './PhotoZoomModal';

interface CollageImage {
  src: string;
  category: string;
  title: string;
  id?: string;
}

interface AnimatedCollageProps {
  images: CollageImage[];
}

export default function AnimatedCollage({ images }: AnimatedCollageProps) {
  const [visibleImages, setVisibleImages] = useState<Set<number>>(new Set());
  const [selectedImage, setSelectedImage] = useState<CollageImage | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleImages((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.1 }
    );

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('.collage-item');
    elements.forEach((el) => {
      observerRef.current?.observe(el);
    });

    return () => {
      elements.forEach((el) => {
        observerRef.current?.unobserve(el);
      });
    };
  }, [images]);

  // Create a masonry-style layout with varying sizes
  const getGridClass = (index: number) => {
    const patterns = [
      'col-span-1 row-span-1',
      'col-span-2 row-span-1',
      'col-span-1 row-span-2',
      'col-span-2 row-span-2',
      'col-span-1 row-span-1',
      'col-span-1 row-span-1',
    ];
    return patterns[index % patterns.length];
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 auto-rows-[200px] gap-4">
        {images.map((image, index) => (
          <div
            key={index}
            data-index={index}
            className={`collage-item ${getGridClass(index)} relative overflow-hidden rounded-lg bg-muted cursor-pointer group transition-opacity duration-700 ${
              visibleImages.has(index) ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transitionDelay: `${(index % 6) * 100}ms`,
            }}
            onClick={() => setSelectedImage(image)}
          >
            <img
              src={image.src}
              alt={image.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              draggable="false"
              onContextMenu={(e) => e.preventDefault()}
              style={{ userSelect: 'none' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <p className="text-white text-sm font-medium">{image.title}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <PhotoZoomModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </>
  );
}
