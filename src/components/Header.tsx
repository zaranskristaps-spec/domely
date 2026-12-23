import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations/translations';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

function Header() {
  const { language, setLanguage } = useLanguage();
  const t = translations[language];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLanguageChange = (lang: 'lv' | 'ru' | 'en') => {
    setLanguage(lang);
    setIsMobileMenuOpen(false);
  };

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-2">
        <nav className="flex items-center">
          <div className="flex items-center gap-2">
            <Link to="/">
              <img
                src="/logo_2_(1).png"
                alt="Domely Property Solutions"
                className="h-16"
              />
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8 ml-12">
            <Link to="/par-mums" className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-lg">
              {t.nav.about}
            </Link>
            <Link to="/pakalpojumi" className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-lg">
              {t.nav.services}
            </Link>
            <Link to="/sanemt-piedavajumu" className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-lg">
              {t.nav.getOffer}
            </Link>
            <Link to="/aktualitates" className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-lg">
              {t.nav.news}
            </Link>
            <Link to="/kontakti" className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-lg">
              {t.nav.contacts}
            </Link>
            <a
              href="https://e-saimnieks.lv/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-lg"
            >
              {t.nav.evide}
            </a>
          </div>

          <div className="hidden md:flex items-center gap-4 ml-auto">
            <button
              onClick={() => setLanguage('lv')}
              className={`transition-colors font-medium ${language === 'lv' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}
            >
              LV
            </button>
            <button
              onClick={() => setLanguage('ru')}
              className={`transition-colors font-medium ${language === 'ru' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}
            >
              RU
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`transition-colors font-medium ${language === 'en' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}
            >
              EN
            </button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-14 h-14 rounded-full bg-orange-600 flex items-center justify-center text-white hover:bg-orange-700 transition-colors ml-auto"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-6 py-4 space-y-4">
            <Link
              to="/par-mums"
              className="block text-gray-700 hover:text-orange-600 transition-colors font-medium text-lg py-2"
              onClick={handleLinkClick}
            >
              {t.nav.about}
            </Link>
            <Link
              to="/pakalpojumi"
              className="block text-gray-700 hover:text-orange-600 transition-colors font-medium text-lg py-2"
              onClick={handleLinkClick}
            >
              {t.nav.services}
            </Link>
            <Link
              to="/sanemt-piedavajumu"
              className="block text-gray-700 hover:text-orange-600 transition-colors font-medium text-lg py-2"
              onClick={handleLinkClick}
            >
              {t.nav.getOffer}
            </Link>
            <Link
              to="/aktualitates"
              className="block text-gray-700 hover:text-orange-600 transition-colors font-medium text-lg py-2"
              onClick={handleLinkClick}
            >
              {t.nav.news}
            </Link>
            <Link
              to="/kontakti"
              className="block text-gray-700 hover:text-orange-600 transition-colors font-medium text-lg py-2"
              onClick={handleLinkClick}
            >
              {t.nav.contacts}
            </Link>
            <a
              href="https://e-saimnieks.lv/"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-gray-700 hover:text-orange-600 transition-colors font-medium text-lg py-2"
              onClick={handleLinkClick}
            >
              {t.nav.evide}
            </a>

            <div className="border-t border-gray-200 pt-4 mt-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleLanguageChange('lv')}
                  className={`transition-colors font-medium text-lg ${language === 'lv' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}
                >
                  LV
                </button>
                <button
                  onClick={() => handleLanguageChange('ru')}
                  className={`transition-colors font-medium text-lg ${language === 'ru' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}
                >
                  RU
                </button>
                <button
                  onClick={() => handleLanguageChange('en')}
                  className={`transition-colors font-medium text-lg ${language === 'en' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
