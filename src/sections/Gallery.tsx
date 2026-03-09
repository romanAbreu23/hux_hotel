import { useState } from 'react';
import { X, ChevronLeft, ChevronRight} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useSwipe } from '@/hooks/useSwipe';
import { galleryImages } from '@/data/content';
import { Button } from '@/components/ui/button';

const categories = ['all', 'hotel', 'rooms', 'terrace', 'meetings', 'huatulco'];

export default function Gallery() {
  const { language, t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState<typeof galleryImages[0] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter((img) => {
        const catMap: Record<string, string> = {
          'hotel': 'Hotel',
          'rooms': 'Habitaciones',
          'terrace': 'Terraza',
          'meetings': 'Sala de Juntas',
          'huatulco': 'Huatulco',
        };
        return img.category === catMap[selectedCategory];
      });

  const openLightbox = (image: typeof galleryImages[0], index: number) => {
    setLightboxImage(image);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  const nextImage = () => {
    const nextIndex = (lightboxIndex + 1) % filteredImages.length;
    setLightboxIndex(nextIndex);
    setLightboxImage(filteredImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = (lightboxIndex - 1 + filteredImages.length) % filteredImages.length;
    setLightboxIndex(prevIndex);
    setLightboxImage(filteredImages[prevIndex]);
  };

  const { touchHandlers, mouseHandlers } = useSwipe(
    {
      onSwipeLeft: nextImage,
      onSwipeRight: prevImage,
    },
    { threshold: 30 }
  );

  return (
    <section id="galeria" className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center max-w-3xl mx-auto mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1464] mb-4">
            {t('gallery.title')}
          </h2>
          <p className="text-lg text-gray-600">
            {t('gallery.subtitle')}
          </p>
        </div>

        {/* Category Filter */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-[#1B1464] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {t(`gallery.categories.${cat}`)}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative aspect-square rounded-xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-xl ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${(index % 8 + 1) * 50}ms` }}
              onClick={() => openLightbox(image, index)}
            >
              <img
                src={image.src}
                alt={language === 'es' ? image.alt : image.altEn}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1464]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-medium">
                  {language === 'es' ? image.alt : image.altEn}
                </p>
                <p className="text-white/70 text-xs">
                  {language === 'es' ? image.category : image.categoryEn}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Floating CTA */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="https://wa.me/529512513404?text=Hola,%20me%20interesa%20reservar%20en%20Hotel%20Aeropuerto%20Express"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-[#F49220] hover:bg-[#F49220]/90 text-white px-8 py-6 text-lg">
              {t('nav.bookNow')}
            </Button>
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors z-10"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Navigation */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 lg:w-12 lg:h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors z-50"
          >
            <ChevronLeft className="w-4 h-4 lg:w-6 lg:h-6 text-white" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 lg:w-12 lg:h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors z-50"
          >
            <ChevronRight className="w-4 h-4 lg:w-6 lg:h-6 text-white" />
          </button>

          {/* Image */}
          <div
            className="relative max-w-5xl max-h-[80vh] px-6 sm:px-10 md:px-16 cursor-grab active:cursor-grabbing select-none z-40"
            onClick={(e) =>{ e.stopPropagation();
            }}
            {...touchHandlers}
            {...mouseHandlers}
          >
            <img
              src={lightboxImage.src}
              alt={language === 'es' ? lightboxImage.alt : lightboxImage.altEn}
              className="max-w-full max-h-[80vh] object-contain rounded-lg pointer-events-none select-none"
              draggable={false}
            />
            {/* Swipe hint for mobile */}
            <div className="text-center mt-4">
              <p className="text-white font-medium">
                {language === 'es' ? lightboxImage.alt : lightboxImage.altEn}
              </p>
              <p className="text-white/60 text-sm">
                {lightboxIndex + 1} / {filteredImages.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
