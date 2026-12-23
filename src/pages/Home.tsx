import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, PhoneCall, Building2, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations/translations';

function Home() {
  const { language } = useLanguage();
  const t = translations[language];
  const latestArticle = t.news.articles[0];

  const ui = {
    lv: {
      badge: 'BIS pārvaldnieku reģistra Nr. 1821 • Rīga, Jūrmala un Latvija',
      ctaOffer: 'Saņemt piedāvājumu',
      ctaNews: 'Aktualitātes: ALTUM 2027',
      bisLabel: 'BIS pārvaldnieka Nr.',
      regLabel: 'Reģ. Nr.',
      emergencyLabel: 'Avārijas dienests 24/7',
      phoneLabel: 'Vispārīgā informācija',
      newsEyebrow: 'Jaunākā aktualitāte',
      readArticle: 'Lasīt pilnu rakstu',
      allNews: 'Visas aktualitātes'
    },
    ru: {
      badge: 'Регистр управляющих BIS № 1821 • Рига, Юрмала и Латвия',
      ctaOffer: 'Получить предложение',
      ctaNews: 'Новости: ALTUM 2027',
      bisLabel: 'Регистр BIS №',
      regLabel: 'Рег. №',
      emergencyLabel: 'Аварийная служба 24/7',
      phoneLabel: 'Общая информация',
      newsEyebrow: 'Последняя новость',
      readArticle: 'Читать полную статью',
      allNews: 'Все новости'
    },
    en: {
      badge: 'BIS Building Manager Registry No. 1821 • Riga, Jurmala & Latvia',
      ctaOffer: 'Get Management Offer',
      ctaNews: 'News: ALTUM 2027',
      bisLabel: 'BIS Registry No.',
      regLabel: 'Reg. No.',
      emergencyLabel: '24/7 Emergency Service',
      phoneLabel: 'General Inquiries',
      newsEyebrow: 'Latest Insight',
      readArticle: 'Read full article',
      allNews: 'All news'
    }
  }[language];

  return (
    <main className="pt-20">
      {/* Full-bleed Hero preserving original sunset building photo and 3 pillars */}
      <section className="relative min-h-[calc(100vh-80px)] flex flex-col justify-between overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-bottom"
          style={{
            backgroundImage: "url('/hero-building.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/75"></div>
        </div>

        <div className="relative max-w-7xl w-full mx-auto px-6 pt-14 md:pt-20 pb-10">
          <div className="text-white max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-sm border border-orange-400/40 text-orange-200 text-sm font-medium mb-6">
              <ShieldCheck className="w-4 h-4 text-orange-400 flex-shrink-0" />
              <span>{ui.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold leading-tight whitespace-pre-line drop-shadow-sm">
              {t.home.hero.title}
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/sanemt-piedavajumu"
                className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg transition-all"
              >
                {ui.ctaOffer}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/aktualitates"
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white border border-white/30 font-semibold px-6 py-3.5 rounded-xl transition-all"
              >
                {ui.ctaNews}
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Core Pillars with enhanced readability */}
        <div className="relative max-w-7xl w-full mx-auto px-6 pb-12 pt-4">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-black/35 backdrop-blur-sm border border-white/15">
              <h3 className="text-2xl md:text-2xl font-bold text-white mb-3">
                {t.home.features.professional.title}
              </h3>
              <p className="text-white/90 text-base leading-relaxed">
                {t.home.features.professional.description}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-black/35 backdrop-blur-sm border border-white/15">
              <h3 className="text-2xl md:text-2xl font-bold text-white mb-3">
                {t.home.features.individual.title}
              </h3>
              <p className="text-white/90 text-base leading-relaxed">
                {t.home.features.individual.description}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-black/35 backdrop-blur-sm border border-white/15">
              <h3 className="text-2xl md:text-2xl font-bold text-white mb-3">
                {t.home.features.fullService.title}
              </h3>
              <p className="text-white/90 text-base leading-relaxed">
                {t.home.features.fullService.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Official Credentials & Quick Contact Bar */}
      <section className="bg-gray-50 border-y border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-orange-600 flex-shrink-0" />
            <div>
              <span className="text-gray-500 block">{ui.bisLabel}</span>
              <strong className="text-gray-900 text-base">1821</strong>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Building2 className="w-5 h-5 text-orange-600 flex-shrink-0" />
            <div>
              <span className="text-gray-500 block">{ui.regLabel}</span>
              <strong className="text-gray-900 text-base">40203622120</strong>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <PhoneCall className="w-5 h-5 text-orange-600 flex-shrink-0" />
            <div>
              <span className="text-gray-500 block">{ui.phoneLabel}</span>
              <a href="tel:+37125217990" className="text-gray-900 hover:text-orange-600 font-bold text-base">
                +371 25217990
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <PhoneCall className="w-5 h-5 text-orange-600 flex-shrink-0" />
            <div>
              <span className="text-gray-500 block">{ui.emergencyLabel}</span>
              <a href="tel:+37128657610" className="text-orange-600 hover:text-orange-700 font-bold text-base">
                +371 28657610
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Latest News Banner (ALTUM 2027) */}
      {latestArticle && (
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-gradient-to-br from-orange-50 to-amber-50/70 border border-orange-200/80 rounded-2xl p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-sm">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-700 bg-orange-100 px-3 py-1 rounded-full mb-3">
                  <FileText className="w-3.5 h-3.5" />
                  <span>{ui.newsEyebrow} &bull; {latestArticle.date}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-snug">
                  {latestArticle.title}
                </h2>
                <p className="text-gray-700 leading-relaxed line-clamp-3">
                  {latestArticle.intro}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 flex-shrink-0 w-full lg:w-auto">
                <Link
                  to="/aktualitates"
                  className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  {ui.readArticle}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default Home;
