import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations/translations';

function Footer() {
  const { language } = useLanguage();
  const t = translations[language];
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);
  const [isCookiePolicyOpen, setIsCookiePolicyOpen] = useState(false);

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/image_(3)_(5).png" alt="Domely Property Solutions" className="h-24" />
            </div>
            <p className="text-gray-400 mb-2">
              {t.footer.tagline}
            </p>
            <p className="text-gray-500 text-sm">
              Reģ. Nr. 40203622120 &bull; BIS pārvaldnieku reģ. Nr. 1821
            </p>
          </div>

          <div>
            <button
              onClick={() => setIsPolicyOpen(!isPolicyOpen)}
              className="font-semibold mb-4 flex items-center gap-2 hover:text-orange-400 transition-colors"
            >
              {t.footer.privacy}
              {isPolicyOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsCookiePolicyOpen(!isCookiePolicyOpen)}
              className="font-semibold mb-4 flex items-center gap-2 hover:text-orange-400 transition-colors"
            >
              {t.footer.cookiePolicy}
              {isCookiePolicyOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.footer.contacts.title}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Mārcienas iela 6-44, Rīga, LV-1035</li>
              <li>
                <a href="mailto:info@domely.lv" className="hover:text-orange-400 transition-colors">
                  info@domely.lv
                </a>
              </li>
              <li>
                <a href="tel:+37125217990" className="hover:text-orange-400 transition-colors">
                  +371 25217990
                </a>
              </li>
              <li className="text-sm text-gray-500">
                24/7: <a href="tel:+37128657610" className="hover:text-orange-400 transition-colors">+371 28657610</a>
              </li>
            </ul>
          </div>
        </div>

        {isPolicyOpen && (
          <div className="mt-8 p-6 bg-gray-800 rounded-lg max-h-96 overflow-y-auto">
            <div className="space-y-4 text-sm text-gray-300">
              <div className="bg-gray-700 p-4 rounded">
                <p className="font-semibold">Sabiedrība ar ierobežotu atbildību "Domely Property Solutions"</p>
                <p>Reģistrācijas numurs: 40203622120 | BIS reģistra Nr. 1821</p>
                <p>Juridiskā adrese: Mārcienas iela 6-44, Rīga, LV-1035</p>
                <p className="mt-2">Spēkā no 2026. gada 23. janvāra</p>
              </div>
              <p>Mēs cienām jūsu privātumu un apstrādājam personas datus atbilstoši Eiropas Savienības Vispārīgajai datu aizsardzības regulai (VDAR).</p>
              <Link
                to="/privatuma-politika"
                className="inline-block text-orange-400 hover:text-orange-300 underline mt-2"
              >
                Lasīt pilnu privātuma politiku &rarr;
              </Link>
            </div>
          </div>
        )}

        {isCookiePolicyOpen && (
          <div className="mt-8 p-6 bg-gray-800 rounded-lg max-h-96 overflow-y-auto">
            <div className="space-y-4 text-sm text-gray-300">
              <div className="bg-gray-700 p-4 rounded">
                <p className="font-semibold">Sabiedrība ar ierobežotu atbildību "Domely Property Solutions"</p>
                <p>Reģistrācijas numurs: 40203622120 | BIS reģistra Nr. 1821</p>
                <p>Juridiskā adrese: Mārcienas iela 6-44, Rīga, LV-1035</p>
              </div>
              <p>Sīkdatnes (cookies) ir nelielas teksta datnes, ko mūsu tīmekļa vietne saglabā Jūsu ierīcē, kad Jūs to apmeklējat.</p>
              <Link
                to="/sikdatnu-politika"
                className="inline-block text-orange-400 hover:text-orange-300 underline mt-2"
              >
                Lasīt pilnu sīkdatņu politiku &rarr;
              </Link>
            </div>
          </div>
        )}

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2026 Sabiedrība ar ierobežotu atbildību "Domely Property Solutions". {t.footer.rights}.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
