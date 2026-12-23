import { Phone, Mail, Building2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations/translations';

function Kontakti() {
  const { language } = useLanguage();
  const t = translations[language];

  const bisLabel =
    language === 'lv'
      ? 'BIS pārvaldnieku reģistra Nr.'
      : language === 'ru'
      ? 'Регистр управляющих BIS №'
      : 'BIS Manager Registry No.';

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
            {t.nav.contacts}
          </h1>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {t.contacts.general}
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="text-orange-600 mt-1 flex-shrink-0" size={20} />
                  <a href="tel:+37125217990" className="text-gray-900 hover:text-orange-600 font-medium">
                    +371 25217990
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="text-orange-600 mt-1 flex-shrink-0" size={20} />
                  <a href="mailto:info@domely.lv" className="text-gray-900 hover:text-orange-600 font-medium">
                    info@domely.lv
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 p-8 rounded-xl border border-orange-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {t.contacts.emergency}
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="text-orange-600 mt-1 flex-shrink-0" size={20} />
                  <a href="tel:+37128657610" className="text-gray-900 hover:text-orange-600 font-medium">
                    +371 28657610
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="text-orange-600 mt-1 flex-shrink-0" size={20} />
                  <a href="mailto:info@domely.lv" className="text-gray-900 hover:text-orange-600 font-medium">
                    info@domely.lv
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-xl border border-orange-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {t.contacts.details}
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Building2 className="text-orange-600 mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="text-gray-900 font-semibold mb-2">{t.contacts.company}</p>
                  <div className="space-y-1 text-gray-700">
                    <p><span className="font-medium">{t.contacts.registration}:</span> 40203622120</p>
                    <p><span className="font-medium">{bisLabel}:</span> 1821</p>
                    <p><span className="font-medium">{t.contacts.address}:</span> Mārcienas iela 6-44, Rīga, LV-1035</p>
                    <p className="mt-3 font-medium">{t.contacts.bank}:</p>
                    <p>AS Swedbank</p>
                    <p>SWIFT: HABALV22</p>
                    <p>LV72HABA0551060155017</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Kontakti;
