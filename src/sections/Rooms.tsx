import { useState, useCallback } from 'react';
import { Wifi, Wind, Tv, Coffee, Bath, PenLine, Check, Users, Bed, Sparkles, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useSwipe } from '@/hooks/useSwipe';
import { rooms } from '@/data/content';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const serviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'WiFi gratis de alta velocidad': Wifi,
  'Free high-speed WiFi': Wifi,
  'Aire acondicionado': Wind,
  'Air conditioning': Wind,
  'TV pantalla plana': Tv,
  'Flat-screen TV': Tv,
  'Cafetera': Coffee,
  'Coffee maker': Coffee,
  'Baño privado': Bath,
  'Private bathroom': Bath,
  'Baño privado con amenidades': Bath,
  'Private bathroom with amenities': Bath,
  'Baño privado amplio': Bath,
  'Spacious private bathroom': Bath,
  'Escritorio de trabajo': PenLine,
  'Work desk': PenLine,
  'Escritorio y perchero': PenLine,
  'Desk and wardrobe': PenLine,
};

export default function Rooms() {
  const { language, t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  const [selectedRoom, setSelectedRoom] = useState<typeof rooms[0] | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const whatsappUrl = (roomName: string) =>
    `https://wa.me/529512513404?text=${encodeURIComponent(
      `Hola, me interesa consultar tarifas para la ${roomName}`
    )}`;

  const nextImage = useCallback(() => {
    if (selectedRoom) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedRoom.images.length);
    }
  }, [selectedRoom]);

  const prevImage = useCallback(() => {
    if (selectedRoom) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedRoom.images.length) % selectedRoom.images.length);
    }
  }, [selectedRoom]);

  const { touchHandlers, mouseHandlers } = useSwipe({
    onSwipeLeft: nextImage,
    onSwipeRight: prevImage,
  }, { threshold: 30 });

  return (
    <section id="habitaciones" className="py-20 lg:py-28 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1464] mb-4">
            {t('rooms.title')}
          </h2>
          <p className="text-lg text-gray-600">
            {t('rooms.subtitle')}
          </p>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div
              key={room.id}
              className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={room.images[0]}
                  alt={language === 'es' ? room.name : room.nameEn}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B1464]/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white">
                    {language === 'es' ? room.name : room.nameEn}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Capacity & Beds */}
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-[#11569C]" />
                    <span>{language === 'es' ? room.capacity : room.capacityEn}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bed className="w-4 h-4 text-[#11569C]" />
                    <span>{language === 'es' ? room.beds : room.bedsEn}</span>
                  </div>
                </div>

                {/* Services Preview */}
                <div className="space-y-2 mb-6">
                  <p className="text-sm font-semibold text-[#1B1464]">
                    {t('rooms.services')}:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(language === 'es' ? room.services : room.servicesEn)
                      .slice(0, 4)
                      .map((service, i) => {
                        const Icon = serviceIcons[service] || Check;
                        return (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-[#29ABE2]/10 text-[#11569C] text-xs rounded-lg"
                          >
                            <Icon className="w-3 h-3" />
                            {service.split(' ').slice(0, 2).join(' ')}
                          </span>
                        );
                      })}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1 border-[#11569C] text-[#11569C] hover:bg-[#11569C] hover:text-white"
                    onClick={() => {
                      setSelectedRoom(room);
                      setCurrentImageIndex(0);
                    }}
                  >
                    {t('rooms.inquire')}
                  </Button>
                  <a
                    href={whatsappUrl(language === 'es' ? room.name : room.nameEn)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button className="w-full bg-[#F49220] hover:bg-[#F49220]/90 text-white">
                      {t('nav.bookNow')}
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="inline-flex flex-col lg:flex-row items-center gap-2 px-6 py-3 bg-[#1B1464]/5 rounded-xl text-gray-600">
            <Sparkles className="w-5 h-5 text-[#F49220]" />
            {t('rooms.allInclude')}
          </p>
        </div>
      </div>

      {/* Room Detail Dialog */}
      {!isFullscreen && (
        <Dialog open={!!selectedRoom} onOpenChange={(open) => {
          if (!open) {
            setSelectedRoom(null);
            setIsFullscreen(false);
          }
        }}>
          <DialogContent
            className="sm:max-w-2xl w-[calc(100%-1rem)] max-h-[90vh] overflow-y-auto p-4 sm:p-6"
            aria-describedby={undefined}
          >
            {selectedRoom && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-xl sm:text-2xl font-bold text-[#1B1464]">
                    {language === 'es' ? selectedRoom.name : selectedRoom.nameEn}
                  </DialogTitle>
                </DialogHeader>

                {/* Image Gallery with Swipe (click to fullscreen) */}
                <div 
                  className="relative h-48 sm:h-64 rounded-xl overflow-hidden mb-6 cursor-grab active:cursor-grabbing select-none"
                  {...touchHandlers}
                  {...mouseHandlers}
                  onClick={() => setIsFullscreen(true)}
                >
                  <img
                    src={selectedRoom.images[currentImageIndex]}
                    alt={language === 'es' ? selectedRoom.name : selectedRoom.nameEn}
                    className="w-full h-full object-cover pointer-events-none"
                    draggable={false}
                  />
                  
                  {/* Navigation Arrows */}
                  {selectedRoom.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          prevImage();
                        }}
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors z-10"
                      >
                        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-[#1B1464]" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          nextImage();
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors z-10"
                      >
                        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#1B1464]" />
                      </button>
                    </>
                  )}

                  {/* Dots */}
                  {selectedRoom.images.length > 1 && (
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                      {selectedRoom.images.map((_, i) => (
                        <button
                          key={i}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImageIndex(i);
                          }}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            i === currentImageIndex ? 'bg-white' : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex items-center gap-4 sm:gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#11569C]" />
                      <span className="font-medium">
                        {language === 'es' ? selectedRoom.capacity : selectedRoom.capacityEn}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bed className="w-4 h-4 sm:w-5 sm:h-5 text-[#11569C]" />
                      <span className="font-medium">
                        {language === 'es' ? selectedRoom.beds : selectedRoom.bedsEn}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#1B1464] mb-2 sm:mb-3">
                      {t('rooms.services')}
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                      {(language === 'es' ? selectedRoom.services : selectedRoom.servicesEn).map(
                        (service, i) => {
                          const Icon = serviceIcons[service] || Check;
                          return (
                            <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                              <Icon className="w-4 h-4 text-[#29ABE2]" />
                              {service}
                            </li>
                          );
                        }
                      )}
                    </ul>
                  </div>

                  <a
                    href={whatsappUrl(
                      language === 'es' ? selectedRoom.name : selectedRoom.nameEn
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="w-full bg-[#F49220] hover:bg-[#F49220]/90 text-white py-5 sm:py-6">
                      {t('rooms.inquire')}
                    </Button>
                  </a>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Fullscreen Lightbox for Room Images */}
      {selectedRoom && isFullscreen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setIsFullscreen(false)}
        >
          {/* Close Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFullscreen(false);
            }}
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors z-10"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Navigation */}
          {selectedRoom.images.length > 1 && (
            <>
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
            </>
          )}

          {/* Image */}
          <div
            className="relative max-w-5xl max-h-[80vh] px-6 sm:px-10 md:px-16 z-40 cursor-grab active:cursor-grabbing select-none"
            onClick={(e) => e.stopPropagation()}
            {...touchHandlers}
            {...mouseHandlers}
          >
            <img
              src={selectedRoom.images[currentImageIndex]}
              alt={language === 'es' ? selectedRoom.name : selectedRoom.nameEn}
              className="max-w-full max-h-[80vh] object-contain rounded-lg pointer-events-none select-none"
              draggable={false}
            />
            {/* Swipe hint for mobile */}
            <div className="text-center mt-4">
              <p className="text-white font-medium">
                {language === 'es' ? selectedRoom.name : selectedRoom.nameEn}
              </p>
              <p className="text-white/60 text-sm">
                {currentImageIndex + 1} / {selectedRoom.images.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
