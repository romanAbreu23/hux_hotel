import { Monitor, Wifi, Wind, Bath, PenLine, Users, Coffee, Check, Calendar } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';

const equipment = [
  { icon: Monitor, text: 'Pantalla/TV para presentaciones', textEn: 'Screen/TV for presentations' },
  { icon: Wifi, text: 'WiFi de alta velocidad', textEn: 'High-speed WiFi' },
  { icon: Wind, text: 'Aire acondicionado independiente', textEn: 'Independent air conditioning' },
  { icon: Bath, text: 'Baño privado adjunto', textEn: 'Adjacent private bathroom' },
  { icon: PenLine, text: 'Escritorio de trabajo', textEn: 'Work desk' },
  { icon: Users, text: 'Sillas ergonómicas', textEn: 'Ergonomic chairs' },
];

const idealUses = [
  'Reuniones de negocios',
  'Capacitaciones',
  'Entrevistas',
  'Reuniones familiares',
];

const idealUsesEn = [
  'Business meetings',
  'Training sessions',
  'Interviews',
  'Family gatherings',
];

export default function MeetingRoom() {
  const { language, t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  const whatsappUrl = `https://wa.me/529512513404?text=${encodeURIComponent(
    'Hola, me interesa cotizar la sala de juntas'
  )}`;

  return (
    <section id="sala-juntas" className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div
            ref={ref}
            className={`order-2 lg:order-1 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#11569C]/10 rounded-full mb-6">
              <Users className="w-4 h-4 text-[#11569C]" />
              <span className="text-[#11569C] text-sm font-medium">{t('meetings.label')}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1464] mb-4">
              {t('meetings.title')}
            </h2>

            <p className="text-lg text-gray-600 mb-6">
              {t('meetings.subtitle')}
            </p>

            <div className="flex items-center gap-2 text-[#F49220] font-semibold mb-8">
              <Users className="w-5 h-5" />
              {t('meetings.capacity')}
            </div>

            {/* Equipment */}
            <div className="mb-8">
              <h3 className="font-semibold text-[#1B1464] mb-4">
                {t('meetings.equipment')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {equipment.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 shadow-sm"
                  >
                    <div className="w-8 h-8 bg-[#29ABE2]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-[#11569C]" />
                    </div>
                    <span className="text-sm text-gray-600">
                      {language === 'es' ? item.text : item.textEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Services */}
            <div className="mb-8">
              <h3 className="font-semibold text-[#1B1464] mb-3">
                {t('meetings.services')}
              </h3>
              <div className="flex items-center gap-2 text-gray-600">
                <Coffee className="w-5 h-5 text-[#F49220]" />
                <span>{t('meetings.included')}</span>
              </div>
            </div>

            {/* Ideal For */}
            <div className="mb-8">
              <h3 className="font-semibold text-[#1B1464] mb-3">
                {t('meetings.idealFor')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {(language === 'es' ? idealUses : idealUsesEn).map((use, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-[#1B1464]/5 text-[#1B1464] text-sm rounded-full"
                  >
                    <Check className="w-3 h-3" />
                    {use}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-[#F49220] hover:bg-[#F49220]/90 text-white px-8 py-6">
                <Calendar className="w-5 h-5 mr-2" />
                {t('meetings.quoteButton')}
              </Button>
            </a>

            <p className="mt-4 text-sm text-gray-500">
              {t('meetings.note')}
            </p>
          </div>

          {/* Image */}
          <div
            className={`order-1 lg:order-2 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/sala-juntas/sala-1.jpg"
                alt="Sala de Juntas"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1464]/40 to-transparent" />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{t('meetings.image.capacityTitle')}</p>
                      <p className="text-2xl font-bold text-[#1B1464]">10 {t('meetings.image.capacity')}</p>
                    </div>
                    <div className="w-12 h-12 bg-[#11569C] rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#11569C]/10 rounded-full -z-10" />
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#F49220]/10 rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
