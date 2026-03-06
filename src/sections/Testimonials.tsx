import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { testimonials } from '@/data/content';

export default function Testimonials() {
  const { language, t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-[#1B1464] via-[#11569C] to-[#1B1464]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`max-w-4xl mx-auto transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6">
              <Star className="w-4 h-4 text-[#F49220] fill-[#F49220]" />
              <span className="text-white/90 text-sm font-medium">{t('testimonials.label')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            {t('testimonials.title')}
            </h2>
          </div>

          {/* Testimonial Card */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 lg:p-12">
              {/* Quote Icon */}
              <Quote className="w-12 h-12 text-[#F49220] mb-6" />

              {/* Testimonial Content */}
              <div className="min-h-[150px]">
                <p className="text-xl lg:text-2xl text-white leading-relaxed mb-8">
                  {language === 'es'
                    ? testimonials[currentIndex].text
                    : testimonials[currentIndex].textEn}
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#F49220] rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xl">
                      {testimonials[currentIndex].author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-semibold">
                      {testimonials[currentIndex].author}
                    </p>
                    <p className="text-white/60 text-sm">
                      {language === 'es'
                        ? testimonials[currentIndex].type
                        : testimonials[currentIndex].typeEn}
                    </p>
                  </div>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mt-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#F49220] fill-[#F49220]" />
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={goToPrev}
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setCurrentIndex(i);
                    }}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === currentIndex ? 'bg-[#F49220]' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={goToNext}
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
