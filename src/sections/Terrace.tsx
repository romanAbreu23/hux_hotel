import { useState, useCallback } from 'react';
import { Clock, Utensils, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useSwipe } from '@/hooks/useSwipe';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const terraceImages = [
  '/images/terraza/restaurante-1.jpg',
  '/images/terraza/restaurante-2.jpg',
  '/images/terraza/terraza-1.jpg',
  '/images/terraza/terraza-2.jpg',
];

export default function Terrace() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  const [showMenuDialog, setShowMenuDialog] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % terraceImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev - 1 + terraceImages.length) % terraceImages.length);
  }, []);

  const { touchHandlers, mouseHandlers } = useSwipe({
    onSwipeLeft: nextImage,
    onSwipeRight: prevImage,
  }, { threshold: 30 });

  return (
    <section id="terraza" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Gallery with Swipe */}
          <div
            ref={ref}
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div 
              className="relative h-[300px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl cursor-grab active:cursor-grabbing select-none"
              {...touchHandlers}
              {...mouseHandlers}
            >
              <img
                src={terraceImages[currentImageIndex]}
                alt="Terraza"
                className="w-full h-full object-cover transition-transform duration-700 pointer-events-none"
                draggable={false}
              />
              
              {/* Navigation Arrows */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors z-10"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-[#1B1464]" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors z-10"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#1B1464]" />
              </button>

              {/* Dots */}
              <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {terraceImages.map((_, i) => (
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

              {/* Swipe hint for mobile */}
              <div className="absolute top-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full sm:hidden">
                ← Desliza →
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-24 sm:w-32 h-24 sm:h-32 bg-[#F49220]/10 rounded-full -z-10" />
            <div className="absolute -top-6 -left-6 w-16 sm:w-24 h-16 sm:h-24 bg-[#29ABE2]/10 rounded-full -z-10" />
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-[#F49220]/10 rounded-full mb-4 sm:mb-6">
              <Utensils className="w-3 h-3 sm:w-4 sm:h-4 text-[#F49220]" />
              <span className="text-[#F49220] text-xs sm:text-sm font-medium">{t('terrace.label')}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#1B1464] mb-3 sm:mb-4">
              {t('terrace.title')}
            </h2>

            <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6">
              {t('terrace.subtitle')}
            </p>

            <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
              {t('terrace.description')}
            </p>

            {/* Hours */}
            <div className="space-y-3 mb-6 sm:mb-8">
              <h3 className="font-semibold text-[#1B1464] flex items-center gap-2 text-sm sm:text-base">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#11569C]" />
                Horarios
              </h3>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <div className="bg-gray-50 rounded-xl p-2 sm:p-4 text-center">
                  <p className="text-xs text-gray-500">{t('terrace.hours.breakfast').split(':')[0]}</p>
                  <p className="font-semibold text-[#1B1464] text-sm sm:text-base">7:00 - 11:00</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-2 sm:p-4 text-center">
                  <p className="text-xs text-gray-500">{t('terrace.hours.lunch').split(':')[0]}</p>
                  <p className="font-semibold text-[#1B1464] text-sm sm:text-base">13:00 - 17:00</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-2 sm:p-4 text-center">
                  <p className="text-xs text-gray-500">{t('terrace.hours.dinner').split(':')[0]}</p>
                  <p className="font-semibold text-[#1B1464] text-sm sm:text-base">18:00 - 22:00</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button
                onClick={() => setShowMenuDialog(true)}
                className="bg-[#F49220] hover:bg-[#F49220]/90 text-white px-4 sm:px-6 py-4 sm:py-6 text-sm sm:text-base"
              >
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                {t('terrace.menuButton')}
              </Button>
            </div>

            <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-gray-500">
              {t('terrace.menuNote')}
            </p>
          </div>
        </div>
      </div>

      {/* Menu Dialog */}
      <Dialog open={showMenuDialog} onOpenChange={setShowMenuDialog}>
        <DialogContent className="sm:max-w-md w-[calc(100%-2rem)]">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl font-bold text-[#1B1464]">
              {t('terrace.menuButton')}
            </DialogTitle>
          </DialogHeader>
          <div className="text-center py-6 sm:py-8">
            <div className="w-16 sm:w-20 h-16 sm:h-20 bg-[#F49220]/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Utensils className="w-8 sm:w-10 h-8 sm:h-10 text-[#F49220]" />
            </div>
            <p className="text-gray-600 mb-2 text-sm sm:text-base">{t('terrace.comingSoon')}</p>
            <p className="text-xs sm:text-sm text-gray-500">
              Consulta nuestro menú directamente en la terraza o por WhatsApp
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
