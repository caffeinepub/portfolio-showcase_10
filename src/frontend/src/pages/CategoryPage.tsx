import { Category } from '../backend';
import { useGetPhotosByCategory } from '../hooks/useQueries';
import PhotoCarousel from '../components/PhotoCarousel';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

interface CategoryPageProps {
  category: keyof typeof Category;
}

const categoryLabels: Record<keyof typeof Category, string> = {
  wedding: 'Wedding',
  products: 'Products',
  interiorsAndArchitectures: 'Interiors & Architecture',
  portraits: 'Portraits',
  personalStories: 'Personal Stories',
  aerials: 'Aerials',
};

const staticImagesByCategory: Record<keyof typeof Category, string[]> = {
  wedding: ['/assets/generated/wedding-1.dim_800x600.png', '/assets/generated/wedding-2.dim_800x600.png'],
  products: ['/assets/generated/product-1.dim_600x600.png', '/assets/generated/product-2.dim_600x600.png'],
  interiorsAndArchitectures: ['/assets/generated/interior-1.dim_900x600.png', '/assets/generated/architecture-1.dim_900x600.png'],
  portraits: ['/assets/generated/portrait-1.dim_600x800.png', '/assets/generated/portrait-2.dim_600x800.png'],
  personalStories: ['/assets/generated/personal-1.dim_800x600.png', '/assets/generated/personal-2.dim_800x600.png'],
  aerials: [
    '/assets/generated/aerial-landscape-1.dim_800x600.png',
    '/assets/generated/aerial-cityscape-1.dim_800x600.png',
    '/assets/generated/aerial-coastal-1.dim_800x600.png',
    '/assets/generated/aerial-forest-1.dim_800x600.png',
    '/assets/generated/aerial-mountain-1.dim_800x600.png',
  ],
};

export default function CategoryPage({ category }: CategoryPageProps) {
  const navigate = useNavigate();
  const { data: photos, isLoading } = useGetPhotosByCategory(category);

  const staticImages = staticImagesByCategory[category] || [];
  const allPhotos = [
    ...staticImages.map((src, index) => ({
      id: `static-${index}`,
      title: `${categoryLabels[category]} ${index + 1}`,
      description: '',
      category: Category[category],
      imageRef: { getDirectURL: () => src } as any,
      likes: BigInt(0),
      uploadDate: BigInt(0),
    })),
    ...(photos || []),
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <button
            onClick={() => navigate({ to: '/' })}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            {categoryLabels[category]}
          </h1>
          <p className="text-muted-foreground text-lg">
            {allPhotos.length} {allPhotos.length === 1 ? 'photo' : 'photos'}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        {isLoading ? (
          <div className="space-y-8">
            <Skeleton className="w-full aspect-video rounded-lg" />
            <div className="flex gap-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="w-24 h-24 rounded-lg" />
              ))}
            </div>
          </div>
        ) : allPhotos.length > 0 ? (
          <PhotoCarousel photos={allPhotos} />
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No photos in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
