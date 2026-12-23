import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations/translations';

function About() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <section className="mb-20 pt-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            {t.about.team}
          </h1>
          <div className="max-w-md mx-auto">
            <div className="text-center">
              <div className="mb-6">
                <img
                  src="/nora-team.jpg"
                  alt="Nora Birkena"
                  className="w-full h-[500px] object-cover object-center rounded-xl shadow-lg"
                />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Nora Birkena
              </h2>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-10 text-center">
            {t.about.experienceTitle}
          </h2>
          <div className="max-w-4xl mx-auto text-gray-700 text-lg leading-relaxed space-y-6">
            <p className="whitespace-pre-line">
              {t.about.intro1}
            </p>
            <p>
              {t.about.intro2}
            </p>
            <p>
              {t.about.intro3}
            </p>
            <p>
              {t.about.intro4}
            </p>
          </div>
        </section>

        <section className="max-w-4xl mx-auto bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 rounded-2xl p-8 md:p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            {t.about.trustTitle}
          </h2>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            {t.about.trustDescription}
          </p>
          <Link
            to="/sanemt-piedavajumu"
            className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-7 py-3 rounded-xl transition-colors"
          >
            {t.about.trustButton}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}

export default About;
