import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations/translations';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

function Aktualitates() {
  const { language } = useLanguage();
  const t = translations[language];
  // Expand the newest article (ALTUM 2027, index 0) by default
  const [expandedArticles, setExpandedArticles] = useState<number[]>([0]);

  const toggleArticle = (index: number) => {
    setExpandedArticles(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        {t.news.articles.map((article: any, articleIndex: number) => {
          const isExpanded = expandedArticles.includes(articleIndex);
          return (
            <article key={articleIndex} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-12">
              <div className="p-8 md:p-12">
                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">
                  <span>{article.date}</span>
                  {article.badge && (
                    <span className="bg-orange-100 text-orange-700 font-semibold px-3 py-0.5 rounded-full text-xs">
                      {article.badge}
                    </span>
                  )}
                </div>

                <h2
                  className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 leading-tight cursor-pointer hover:text-orange-600 transition-colors flex items-center justify-between gap-4"
                  onClick={() => toggleArticle(articleIndex)}
                >
                  <span>{article.title}</span>
                  {isExpanded ? (
                    <ChevronUp className="flex-shrink-0 text-orange-600" />
                  ) : (
                    <ChevronDown className="flex-shrink-0 text-gray-500" />
                  )}
                </h2>

                {article.subtitle && (
                  <p className="text-lg text-gray-600 mb-8 italic">
                    {article.subtitle}
                  </p>
                )}

                <div className="flex flex-col md:flex-row gap-8 mb-8">
                  {articleIndex === 2 && (
                    <img
                      src="https://images.pexels.com/photos/6863332/pexels-photo-6863332.jpeg?auto=compress&cs=tinysrgb&w=800"
                      alt="Financial planning and debt management"
                      className="w-full md:w-1/3 rounded-lg shadow-md object-cover"
                    />
                  )}
                  <div className="prose prose-lg max-w-none text-gray-700 flex-1 leading-relaxed">
                    <p style={{ whiteSpace: 'pre-line' }}>
                      {article.intro}
                    </p>
                  </div>
                </div>

                {!isExpanded && (
                  <button
                    type="button"
                    onClick={() => toggleArticle(articleIndex)}
                    className="inline-flex items-center gap-1.5 text-orange-600 hover:text-orange-700 font-semibold"
                  >
                    {language === 'lv' ? 'Lasīt vairāk' : language === 'ru' ? 'Читать далее' : 'Read more'}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                )}

                <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
                  {isExpanded && (
                    <>
                      {article.sections.map((section: any, sectionIndex: number) => (
                        <div key={sectionIndex} className={section.callout ? 'bg-orange-50/70 border border-orange-200/80 border-l-4 border-l-orange-600 rounded-xl p-6 mt-6' : ''}>
                          <h3 className={`text-xl md:text-2xl font-bold text-gray-900 ${section.callout ? 'mb-3' : 'mt-8 mb-4'}`}>
                            {section.title}
                          </h3>

                          {section.intro && <p className="mb-3 leading-relaxed">{section.intro}</p>}

                          {section.list && (
                            <ul className="list-disc pl-6 space-y-2 mb-3">
                              {section.list.map((item: string, itemIndex: number) => (
                                <li key={itemIndex}>{item}</li>
                              ))}
                            </ul>
                          )}

                          {section.orderedList && (
                            <ol className="list-decimal pl-6 space-y-2 mb-3">
                              {section.orderedList.map((item: string, itemIndex: number) => (
                                <li key={itemIndex}>{item}</li>
                              ))}
                            </ol>
                          )}

                          {section.table && (
                            <div className="overflow-x-auto my-5 rounded-xl border border-gray-200">
                              <table className="w-full text-left border-collapse text-base">
                                <thead>
                                  <tr className="bg-gray-50 border-b border-gray-200">
                                    {section.table.headers.map((h: string, hi: number) => (
                                      <th key={hi} className="px-5 py-3 font-semibold text-gray-900">{h}</th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {section.table.rows.map((row: string[], ri: number) => (
                                    <tr key={ri} className="border-b border-gray-100 last:border-b-0">
                                      {row.map((cell: string, ci: number) => (
                                        <td key={ci} className={`px-5 py-3 ${ci === 1 ? 'font-bold text-orange-700' : 'text-gray-800'}`}>
                                          {cell}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}

                          {section.content && (
                            <p className="leading-relaxed" style={{ whiteSpace: 'pre-line' }}>{section.content}</p>
                          )}

                          {section.outro && <p className="mt-3 text-gray-700 italic">{section.outro}</p>}
                        </div>
                      ))}

                      {article.expert && (
                        <div className="bg-gray-50 p-6 rounded-xl mt-8">
                          <h3 className="text-xl font-bold text-gray-900 mb-3">
                            {article.expert.title}
                          </h3>
                          <p className="italic">
                            {article.expert.quote}
                          </p>
                        </div>
                      )}

                      {article.conclusion && (
                        <p className="font-semibold mt-8">
                          {article.conclusion}
                        </p>
                      )}

                      {article.cta && (
                        <div className="bg-gray-900 text-white rounded-2xl p-7 mt-8">
                          <h3 className="text-xl font-bold mb-2">{article.cta.title}</h3>
                          <p className="text-gray-300 mb-5 leading-relaxed">{article.cta.text}</p>
                          <Link
                            to="/sanemt-piedavajumu"
                            className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                          >
                            {article.cta.button}
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      )}

                      {article.moreInfo && (
                        <p className="text-gray-600 italic">
                          {article.moreInfo}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default Aktualitates;
