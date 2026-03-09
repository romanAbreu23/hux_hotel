import { Plane, 
  Phone, 
  Mail,
  MapPin, 
  Clock,
  Home,
  BedDouble,
  Utensils,
  Users, 
  BookImage,
  MessageCircle 
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const quickLinksHotel = [
  { key: 'nav.home', href: '#inicio', icon: <Home className='w-4 h-4' /> },
  { key: 'nav.location', href: '#ubicacion', icon: <MapPin className='w-4 h-4' /> },
  { key: 'nav.gallery', href: '#galeria', icon: <BookImage className='w-4 h-4' /> },
  { key: 'nav.contact', href: '#contacto', icon: <MessageCircle className='w-4 h-4' /> },
];

const quickLinksService = [
  { key: 'nav.rooms', href: '#habitaciones', icon: <BedDouble className='w-4 h-4' /> },
  { key: 'nav.terrace', href: '#terraza', icon: <Utensils className='w-4 h-4' /> },
  { key: 'nav.meetings', href: '#sala-juntas', icon: <Users className='w-4 h-4' /> },
];

export default function Footer() {
  const { t } = useLanguage();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1B1464] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-[#F49220] rounded-lg">
                <Plane className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-xl">Aeropuerto</span>
                <span className="block text-[#29ABE2] text-sm">Express</span>
              </div>
            </div>
            <p className="text-white/70 text-sm mb-4">
              {t('footer.slogan')}
            </p>
            <div className="flex items-center gap-2 text-[#F49220] font-semibold mb-4">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{t('footer.reception')}</span>
            </div>

            <div className="bg-[#11569C]/50 rounded-xl p-4">
              <p className="text-xs text-white/60 mb-1">{t('footer.card.subtitle')}</p>
              <p className="text-sm font-semibold">{t('footer.card.title')}</p>
              <p className="text-xs text-white/60 mt-1">{t('footer.card.location')}</p>
            </div>
          </div>

          {/* Quick Links Hotel */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              {quickLinksHotel.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/70 hover:text-[#F49220] transition-colors text-sm flex items-center justify-start gap-2"
                  >
                    {link.icon}
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              {quickLinksService.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/70 hover:text-[#F49220] transition-colors text-sm flex items-center justify-start gap-2"
                  >
                    {link.icon}
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:9512513404"
                  className="flex items-center gap-2 text-white/70 hover:text-[#F49220] transition-colors text-sm"
                >
                  <Phone className="w-4 h-4" />
                  951 251 3404
                </a>
              </li>
              <li>
                <a
                  href="mailto:reserva@aeropuertoexpress.com"
                  className="flex items-center gap-2 text-white/70 hover:text-[#F49220] transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" />
                  reserva@aeropuertoexpress.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/70 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                C. Caoba 1, 70985 Aguaje el Zapote,<br />
                Santa María Huatulco, Oaxaca, México
                </span>
              </li>
            </ul>
          </div>

          {/* Social & Badge 
          <div>
            <h3 className="font-semibold text-lg mb-4">Social</h3>
            <div className="flex gap-3 mb-6">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#F49220] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#F49220] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <div className="bg-[#11569C]/50 rounded-xl p-4">
              <p className="text-xs text-white/60 mb-1">Certificación</p>
              <p className="text-sm font-semibold">Hotel limpio y seguro</p>
              <p className="text-xs text-white/60 mt-1">Oaxaca, México</p>
            </div>
          </div>
          */}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-white/60">
            <p>
              © {new Date().getFullYear()} Hotel Aeropuerto Express. {t('footer.rights')}.
            </p>
            <p>
              Huatulco, Oaxaca, México
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
