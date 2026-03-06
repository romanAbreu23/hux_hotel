import { MapPin, Navigation, Clock, Ban, Check } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { services, distances } from '@/data/content';

const serviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'clock': Clock,
  'wifi': () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
    </svg>
  ),
  'car': () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
  ),
  'sparkles': () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  'plane': () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  ),
  'wheelchair': () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  'ban': Ban,
};

export default function Location() {
  const { language, t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="ubicacion" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1464] mb-4">
            {t('location.title')}
          </h2>
          <p className="text-lg text-gray-600">
            {t('location.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map & Address */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            {/* Map */}
            <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl mb-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1141.5447481274812!2d-96.2586887837288!3d15.767871337193899!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85bf290064b7c851%3A0x3e4e919de396df4e!2sHotel%20Aeropuerto%20Express%20Huatulco!5e0!3m2!1ses!2smx!4v1769105428573!5m2!1ses!2smx"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Hotel Aeropuerto Express"
              />
            </div>

            {/* Address Card */}
            <div className="bg-gradient-to-br from-[#1B1464] to-[#11569C] rounded-2xl p-6 text-white">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">{t('location.address')}</h3>
                  <p className="text-white/80 text-sm mb-4">
                    C. Caoba 1, 70985 Aguaje el Zapote,<br />
                    Santa María Huatulco, Oaxaca, México
                  </p>
                  <a
                    href="https://maps.google.com/?q=15.7678766,-96.2570864"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#F49220] rounded-lg text-sm font-medium hover:bg-[#F49220]/90 transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    {t('location.howToGet')}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Distances & Services */}
          <div
            className={`space-y-8 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            {/* Distances */}
            <div>
              <h3 className="font-semibold text-[#1B1464] text-lg mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#11569C]" />
                {t('location.distances')}
              </h3>
              <div className="space-y-3">
                {distances.map((distance) => (
                  <div
                    key={distance.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-[#29ABE2]/5 transition-colors"
                  >
                    <span className="text-gray-700">
                      {language === 'es' ? distance.name : distance.nameEn}
                    </span>
                    <span className="font-semibold text-[#1B1464]">{distance.distance}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold text-[#1B1464] text-lg mb-4 flex items-center gap-2">
                <Check className="w-5 h-5 text-[#11569C]" />
                {t('location.services')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((service) => {
                  const Icon = serviceIcons[service.icon] || Check;
                  return (
                    <div
                      key={service.id}
                      className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 shadow-sm"
                    >
                      <div className="w-8 h-8 bg-[#29ABE2]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-[#11569C]" />
                      </div>
                      <span className="text-sm text-gray-600">
                        {language === 'es' ? service.text : service.textEn}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Policies */}
            <div className="bg-[#F49220]/10 rounded-2xl p-6">
              <h3 className="font-semibold text-[#1B1464] text-lg mb-4">
                {t('location.policies')}
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm text-gray-700">
                  <Clock className="w-5 h-5 text-[#F49220] flex-shrink-0" />
                  {t('location.checkInOut')}
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-700">
                  <Ban className="w-5 h-5 text-[#F49220] flex-shrink-0" />
                  {t('location.pets')}
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-700">
                  <svg className="w-5 h-5 text-[#F49220] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                  {t('location.stairs')}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
