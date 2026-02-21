import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import AnimatedCollage from '../components/AnimatedCollage';
import { useGetAllPhotos } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import { Camera } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const { data: photos, isLoading } = useGetAllPhotos();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Static images for initial display
  const staticImages = [
    { src: '/assets/generated/wedding-1.dim_800x600.png', category: 'wedding', title: 'Wedding Ceremony' },
    { src: '/assets/generated/wedding-2.dim_800x600.png', category: 'wedding', title: 'Wedding Reception' },
    { src: '/assets/generated/product-1.dim_600x600.png', category: 'products', title: 'Luxury Watch' },
    { src: '/assets/generated/product-2.dim_600x600.png', category: 'products', title: 'Cosmetics' },
    { src: '/assets/generated/interior-1.dim_900x600.png', category: 'interiors', title: 'Modern Interior' },
    { src: '/assets/generated/architecture-1.dim_900x600.png', category: 'architecture', title: 'Contemporary Architecture' },
    { src: '/assets/generated/portrait-1.dim_600x800.png', category: 'portraits', title: 'Professional Portrait' },
    { src: '/assets/generated/portrait-2.dim_600x800.png', category: 'portraits', title: 'Lifestyle Portrait' },
    { src: '/assets/generated/personal-1.dim_800x600.png', category: 'personal', title: 'Personal Story' },
    { src: '/assets/generated/personal-2.dim_800x600.png', category: 'personal', title: 'Candid Moment' },
    { src: '/assets/generated/aerial-landscape-1.dim_800x600.png', category: 'aerials', title: 'Aerial Landscape' },
    { src: '/assets/generated/aerial-cityscape-1.dim_800x600.png', category: 'aerials', title: 'Aerial Cityscape' },
    { src: '/assets/generated/aerial-coastal-1.dim_800x600.png', category: 'aerials', title: 'Aerial Coastal' },
  ];

  // Combine static images with backend photos
  const allImages = [
    ...staticImages,
    ...(photos || []).slice(0, 20).map(photo => ({
      src: photo.imageRef.getDirectURL(),
      category: photo.category,
      title: photo.title,
      id: photo.id,
    }))
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center bg-gradient-to-b from-muted/50 to-background">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-accent/10 rounded-full mb-6">
            <Camera className="h-8 w-8 text-accent-foreground" />
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-foreground tracking-tight">
            Capturing Moments,<br />Creating Memories
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Professional photography services for weddings, portraits, products, and architectural spaces
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => navigate({ to: '/shop' })}
              className="px-8 py-3 bg-foreground text-background rounded-full font-medium hover:bg-foreground/90 transition-colors"
            >
              Shop Prints
            </button>
            <button
              onClick={() => navigate({ to: '/contact' })}
              className="px-8 py-3 border-2 border-border rounded-full font-medium hover:bg-accent transition-colors"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* Animated Collage Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Featured Work
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore a curated selection of our finest photography across various categories
          </p>
        </div>

        {isLoading && !mounted ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square rounded-lg" />
            ))}
          </div>
        ) : (
          <AnimatedCollage images={allImages} />
        )}
      </section>

      {/* Categories Preview */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">
            Explore Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { path: '/wedding', label: 'Wedding', image: '/assets/generated/wedding-1.dim_800x600.png' },
              { path: '/products', label: 'Products', image: '/assets/generated/product-1.dim_600x600.png' },
              { path: '/interiors-and-architectures', label: 'Interiors & Architecture', image: '/assets/generated/interior-1.dim_900x600.png' },
              { path: '/portraits', label: 'Portraits', image: '/assets/generated/portrait-1.dim_600x800.png' },
              { path: '/personal-stories', label: 'Personal Stories', image: '/assets/generated/personal-1.dim_800x600.png' },
              { path: '/aerials', label: 'Aerials', image: '/assets/generated/aerial-landscape-1.dim_800x600.png' },
            ].map((category) => (
              <button
                key={category.path}
                onClick={() => navigate({ to: category.path })}
                className="group relative overflow-hidden rounded-lg aspect-[4/3] bg-muted"
              >
                <img
                  src={category.image}
                  alt={category.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  draggable="false"
                  onContextMenu={(e) => e.preventDefault()}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6">
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    {category.label}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
