import { Phone, Mail, MapPin, MessageCircle, Clock, Check } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';

export default function Contact() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  const whatsappUrl = `https://wa.me/529512513404?text=${encodeURIComponent(
    t('whatsapp.message')
  )}`;

  return (
    <section id="contacto" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center max-w-3xl mx-auto mb-12 sm:mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1464] mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          {/* WhatsApp CTA - Principal */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white h-full flex flex-col">
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>
                <div>
                  <p className="text-white/80 text-xs sm:text-sm">{t('contact.info.phone')}</p>
                  <p className="text-xl sm:text-2xl font-bold">951 251 3404</p>
                  <span className="inline-flex items-center gap-1 text-xs bg-white/20 px-2 py-0.5 rounded-full mt-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    {t('contact.response')}
                  </span>
                </div>
              </div>

              <div className="flex-1 space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-300 flex-shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-white/90">{t('contact.list.p1')}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-300 flex-shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-white/90">{t('contact.list.p2')}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-300 flex-shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-white/90">{t('contact.list.p3')}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-300 flex-shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-white/90">{t('contact.list.p4')}</p>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full bg-white text-[#25D366] hover:bg-white/90 h-12 sm:h-14 font-semibold text-sm sm:text-base">
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                  {t('contact.whatsappCta')}
                </Button>
              </a>
            </div>
          </div>

          {/* Contact Info Cards */}
          <div
            className={`space-y-4 sm:space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            {/* Phone */}
            <div className="flex items-center gap-3 sm:gap-4 p-4 sm:p-6 bg-gray-50 rounded-xl sm:rounded-2xl">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#11569C]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-[#11569C]" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-500">{t('contact.info.phone')}</p>
                <a href="tel:9512513404" className="text-[#1B1464] font-semibold text-base sm:text-lg hover:text-[#11569C]">
                  951 251 3404
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 sm:gap-4 p-4 sm:p-6 bg-gray-50 rounded-xl sm:rounded-2xl">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#11569C]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-[#11569C]" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-500">{t('contact.info.email')}</p>
                <a href="mailto:reserva@aeropuertoexpress.com" className="text-[#1B1464] font-semibold text-base sm:text-lg hover:text-[#11569C]">
                  reserva@aeropuertoexpress.com
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3 sm:gap-4 p-4 sm:p-6 bg-gray-50 rounded-xl sm:rounded-2xl">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#11569C]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-[#11569C]" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-500">{t('contact.info.address')}</p>
                <p className="text-[#1B1464] font-semibold text-sm sm:text-base">
                  Carretera Costera Pinotepa-Salina Cruz Km 237,<br />
                  Santa María Huatulco, Oaxaca
                </p>
              </div>
            </div>

            {/* Availability Note */}
            <div className="bg-[#F49220]/10 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <div className="flex items-center gap-2 sm:gap-3 mb-2">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#F49220]" />
                <h4 className="font-semibold text-[#1B1464] text-sm sm:text-base">{t('contact.card.title')}</h4>
              </div>
              <p className="text-gray-600 text-xs sm:text-sm">
              {t('contact.card.text')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
