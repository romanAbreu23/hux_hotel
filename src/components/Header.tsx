import { useState, useEffect } from 'react';
import { Menu,
  X,
  Home,
  BedDouble,
  Utensils,
  Users, 
  MapPin,
  BookImage,
  MessageCircle
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useHeaderScroll } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';

const navItemsDesktop = [
  { key: 'nav.rooms', href: '#habitaciones', icon: <BedDouble className='w-6 h-6' /> },
  { key: 'nav.terrace', href: '#terraza', icon: <Utensils className='w-6 h-6' /> },
  { key: 'nav.meetings', href: '#sala-juntas', icon: <Users className='w-6 h-6' /> },
  { key: 'nav.location', href: '#ubicacion', icon: <MapPin className='w-6 h-6' /> },
  { key: 'nav.gallery', href: '#galeria', icon: <BookImage className='w-6 h-6' /> },
  { key: 'nav.contact', href: '#contacto', icon: <MessageCircle className='w-6 h-6' /> },
];

const navItemsMobile = [
  { key: 'nav.home', href: '#inicio', icon: <Home className='w-6 h-6' /> },
  { key: 'nav.rooms', href: '#habitaciones', icon: <BedDouble className='w-6 h-6' /> },
  { key: 'nav.terrace', href: '#terraza', icon: <Utensils className='w-6 h-6' /> },
  { key: 'nav.meetings', href: '#sala-juntas', icon: <Users className='w-6 h-6' /> },
  { key: 'nav.location', href: '#ubicacion', icon: <MapPin className='w-6 h-6' /> },
  { key: 'nav.gallery', href: '#galeria', icon: <BookImage className='w-6 h-6' /> },
  { key: 'nav.contact', href: '#contacto', icon: <MessageCircle className='w-6 h-6' /> },
];

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const isScrolled = useHeaderScroll();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-2'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#inicio');
              }}
              className="flex items-center gap-2 group"
            >
              <div>
                <img
                  src="/images/hotel/logo.png"
                  alt="Hotel Aeropuerto Express"
                  className="w-14 h-6"
                />
              </div>
              <div className="flex flex-col">
                <span className={`font-bold text-lg leading-tight transition-colors ${
                  isScrolled ? 'text-[#1B1464]' : 'text-white'
                }`}>
                  Aeropuerto
                </span>
                <span className={`text-sm leading-tight transition-colors ${
                  isScrolled ? 'text-[#11569C]' : 'text-white/90'
                }`}>
                  Express
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItemsDesktop.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-all hover:scale-105 ${
                    isScrolled
                      ? 'text-[#1B1464] hover:bg-[#1B1464]/10'
                      : 'text-white hover:bg-white/20'
                  }`}
                >
                  {t(item.key)}
                </a>
              ))}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {/* Language Toggle */}
              <div className={`flex items-center rounded-lg p-1 transition-colors ${
                isScrolled ? 'bg-gray-100' : 'bg-white/20 backdrop-blur-sm'
              }`}>
                <button
                  onClick={() => setLanguage('es')}
                  className={`px-2 py-1 text-xs font-medium rounded transition-all ${
                    language === 'es'
                      ? isScrolled
                        ? 'bg-[#1B1464] text-white'
                        : 'bg-white text-[#1B1464]'
                      : isScrolled
                      ? 'text-[#1B1464] hover:bg-[#1B1464]/10'
                      : 'text-white hover:bg-white/20'
                  }`}
                >
                  ES
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-1 text-xs font-medium rounded transition-all ${
                    language === 'en'
                      ? isScrolled
                        ? 'bg-[#1B1464] text-white'
                        : 'bg-white text-[#1B1464]'
                      : isScrolled
                      ? 'text-[#1B1464] hover:bg-[#1B1464]/10'
                      : 'text-white hover:bg-white/20'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* CTA Button - Desktop */}
              <a
                href="https://wa.me/529512513404?text=Hola,%20me%20interesa%20reservar%20en%20Hotel%20Aeropuerto%20Express"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:block"
              >
                <Button
                  className="bg-[#F49220] hover:bg-[#F49220]/90 text-white font-semibold px-4 py-2 rounded-lg transition-all hover:scale-105 hover:shadow-lg"
                >
                  {t('nav.bookNow')}
                </Button>
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`lg:hidden p-2 rounded-lg transition-colors ${
                  isScrolled
                    ? 'text-[#1B1464] hover:bg-[#1B1464]/10'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu - Separado del header con z-index más alto */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[100]">
          {/* Backdrop oscuro sólido */}
          <div 
            className="absolute inset-0 bg-black/60"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Menu Panel - Fondo blanco sólido sin transparencia */}
          <div className="absolute right-0 top-0 bottom-0 w-[280px] bg-white shadow-2xl flex flex-col">
            {/* Header del menú */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
              {/* Logo */}
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#inicio');
              }}
              className="flex items-center gap-2 group"
            >
              <div>
                <img
                  src="/images/hotel/logo.png"
                  alt="Hotel Aeropuerto Express"
                  className="w-14 h-6"
                />
              </div>
              <div className="flex flex-col">
                <span className={`font-bold text-lg leading-tight transition-colors text-[#1B1464]
                }`}>
                  Aeropuerto
                </span>
                <span className={`text-sm leading-tight transition-colors text-[#11569C]
                }`}>
                  Express
                </span>
              </div>
            </a>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-lg text-[#1B1464] hover:bg-gray-100 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Links de navegación */}
            <nav className="flex flex-col items-center justify-center p-4 gap-1 bg-white flex-1 overflow-y-auto">
              {navItemsMobile.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="px-4 py-3 text-[#1B1464] font-medium rounded-lg hover:bg-[#1B1464]/10 transition-colors flex items-center justify-center gap-2"
                >
                  
                  {item.icon}
                  {t(item.key)}
                </a>
              ))}
            </nav>

            {/* Botón de reserva */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <a
                href="https://wa.me/529512513404?text=Hola,%20me%20interesa%20reservar%20en%20Hotel%20Aeropuerto%20Express"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full bg-[#F49220] hover:bg-[#F49220]/90 text-white font-semibold py-3 rounded-lg">
                  {t('nav.bookNow')}
                </Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
