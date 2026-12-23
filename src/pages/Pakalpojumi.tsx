import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations/translations';

function Pakalpojumi() {
  const { language } = useLanguage();
  const t = translations[language];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqContent = {
    lv: {
      title: 'Kā nomainīt mājas apsaimniekotāju?',
      subtitle: 'Pāreja pie jauna pārvaldnieka ir skaidrs, likumā noteikts process — palīdzam to organizēt soli pa solim.',
      cta: 'Pieprasīt piedāvājumu savai mājai',
      items: [
        {
          q: '1. Cik balsu nepieciešams, lai nomainītu apsaimniekotāju?',
          a: 'Lai pieņemtu dzīvokļu īpašnieku kopības lēmumu par pārvaldnieka maiņu un jauna līguma slēgšanu, nepieciešams, lai "par" nobalsotu dzīvokļu īpašnieki, kuri pārstāv vairāk nekā pusi (50% + 1) no visiem mājā esošajiem dzīvokļu īpašumiem. Balsojumu var veikt kopsapulcē, aptaujā vai elektroniski BIS sistēmā.'
        },
        {
          q: '2. Kas notiek ar mājas uzkrājumu fondu pārvaldnieka maiņas gadījumā?',
          a: 'Mājas uzkrājumu fonds pieder dzīvokļu īpašnieku kopībai, nevis iepriekšējam pārvaldniekam. Pārņemot māju, iepriekšējam pārvaldniekam ir pienākums nodot gan mājas lietu un dokumentāciju, gan visus neizlietotos uzkrājumu līdzekļus.'
        },
        {
          q: '3. Cik ilgs ir pārejas process un vai Domely palīdz ar dokumentiem?',
          a: 'Parasti pāreja aizņem 1–3 mēnešus atkarībā no esošā līguma uzteikuma termiņa. Mēs bez maksas sagatavojam piedāvājumu, palīdzam ar aptaujas un balsošanas dokumentiem, reģistrējam izmaiņas BIS un pārslēdzam komunālo pakalpojumu līgumus.'
        }
      ]
    },
    ru: {
      title: 'Как сменить управляющего домом?',
      subtitle: 'Переход к новому управляющему — прозрачный процесс, установленный законом. Мы помогаем на каждом этапе.',
      cta: 'Запросить предложение для дома',
      items: [
        {
          q: '1. Сколько голосов нужно для смены управляющего?',
          a: 'Для принятия решения сообщества собственников необходимо, чтобы "за" проголосовали собственники, представляющие более половины (50% + 1) всех квартирных собственностей дома. Голосовать можно на собрании, путём опроса или электронно в системе BIS.'
        },
        {
          q: '2. Что происходит с накопительным фондом дома?',
          a: 'Накопительный фонд принадлежит сообществу собственников квартир, а не предыдущему управляющему. При передаче дома прежний управляющий обязан передать дело дома, документацию и все неиспользованные средства.'
        },
        {
          q: '3. Сколько длится переход и помогает ли Domely с документами?',
          a: 'Обычно процесс занимает 1–3 месяца в зависимости от срока расторжения текущего договора. Мы бесплатно готовим предложение, помогаем оформить документы для голосования, регистрируем изменения в BIS и перезаключаем договоры с поставщиками услуг.'
        }
      ]
    },
    en: {
      title: 'How to Switch Your Building Manager?',
      subtitle: 'Transitioning to a new manager is a clear statutory process — we guide your community step by step.',
      cta: 'Request a Proposal for Your Building',
      items: [
        {
          q: '1. How many votes are required to change building managers?',
          a: 'A resolution requires more than half (50% + 1) of all apartment properties in the building voting in favour, either at a general meeting, via written survey, or electronically in the BIS system.'
        },
        {
          q: '2. What happens to our building’s reserve fund?',
          a: 'The reserve fund belongs to the community of apartment owners, not the previous manager. Upon handover, the outgoing manager must transfer the building file, documentation, and all unused reserve funds.'
        },
        {
          q: '3. How long does the transition take and does Domely assist?',
          a: 'Transitions typically take 1–3 months depending on your current contract’s notice period. We prepare a tailored proposal free of charge, assist with voting documents, update BIS records, and transfer utility agreements.'
        }
      ]
    }
  }[language];

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
            <img
              src="/WhatsApp_Image_2026-03-18_at_16.33.39_(1).jpeg"
              alt="Telpu un teritorijas uzkopšana"
              className="w-full h-64 object-cover object-center"
            />
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {t.services.cleaning.title}
              </h2>
              <ul className="space-y-2 text-gray-700">
                {t.services.cleaning.items.map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
            <img
              src="/WhatsApp_Image_2026-03-18_at_16.33.39.jpeg"
              alt="Pārvaldes un administratīvie pakalpojumi"
              className="w-full h-64 object-cover"
            />
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {t.services.administrative.title}
              </h2>
              <ul className="space-y-2 text-gray-700">
                {t.services.administrative.items.map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
            <img
              src="/WhatsApp_Image_2026-03-18_at_16.33.39_(2).jpeg"
              alt="Inženiertīklu uzturēšana"
              className="w-full h-64 object-cover"
            />
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {t.services.engineering.title}
              </h2>
              <ul className="space-y-2 text-gray-700">
                {t.services.engineering.items.map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ: How to switch property manager */}
        <section className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">{faqContent.title}</h2>
            <p className="text-gray-600 text-lg">{faqContent.subtitle}</p>
          </div>

          <div className="space-y-4 mb-12">
            {faqContent.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border border-gray-200 rounded-xl bg-gray-50/60 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold text-gray-900 hover:text-orange-600 transition-colors"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-orange-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-orange-600 flex-shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-gray-700 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              to="/sanemt-piedavajumu"
              className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md transition-colors"
            >
              {faqContent.cta}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Pakalpojumi;
