import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations/translations';
import { Mail, Phone, ShieldCheck } from 'lucide-react';

function GetOffer() {
  const { language } = useLanguage();
  const t = translations[language];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    apartments: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const extraLabels = {
    lv: { phone: 'Tālrunis', address: 'Ēkas adrese', apartments: 'Dzīvokļu skaits mājā' },
    ru: { phone: 'Телефон', address: 'Адрес дома', apartments: 'Количество квартир' },
    en: { phone: 'Phone', address: 'Building Address', apartments: 'Number of Apartments' }
  }[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Keep payload 100% compatible with existing Supabase send-offer-email function
    const composedMessage = [
      formData.phone ? `${extraLabels.phone}: ${formData.phone}` : '',
      formData.address ? `${extraLabels.address}: ${formData.address}` : '',
      formData.apartments ? `${extraLabels.apartments}: ${formData.apartments}` : '',
      formData.message
    ].filter(Boolean).join('\n');

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      if (!supabaseUrl || !supabaseAnonKey) {
        const subject = encodeURIComponent(`Piedāvājuma pieprasījums — ${formData.address || 'domely.lv'}`);
        const body = encodeURIComponent(`Vārds: ${formData.name}\nE-pasts: ${formData.email}\n\n${composedMessage}`);
        window.location.href = `mailto:info@domely.lv?subject=${subject}&body=${body}`;
        setSubmitStatus('success');
        return;
      }

      const response = await fetch(
        `${supabaseUrl}/functions/v1/send-offer-email`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${supabaseAnonKey}`
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: composedMessage
          })
        }
      );

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', address: '', apartments: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-white pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {t.getOffer.title && (
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 sm:mb-8">
            {t.getOffer.title}
          </h1>
        )}

        <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-8 sm:mb-12 leading-relaxed whitespace-pre-line">
          {t.getOffer.subtitle}
        </p>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 mb-12">
          <div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t.getOffer.form.name} *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                  placeholder={t.getOffer.form.name}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {t.getOffer.form.email} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                    placeholder={t.getOffer.form.email}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {extraLabels.phone}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                    placeholder="+371 20000000"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {extraLabels.address}
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                    placeholder="Rīga / Jūrmala"
                  />
                </div>
                <div>
                  <label htmlFor="apartments" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {extraLabels.apartments}
                  </label>
                  <input
                    type="number"
                    id="apartments"
                    name="apartments"
                    min={2}
                    value={formData.apartments}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                    placeholder="36"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t.getOffer.form.message} *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition resize-none"
                  placeholder={t.getOffer.form.message}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-orange-600 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-orange-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {language === 'lv' ? 'Nosūta...' : language === 'ru' ? 'Отправка...' : 'Sending...'}
                  </span>
                ) : (
                  t.getOffer.form.submit
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                  {language === 'lv' ? 'Paldies! Jūsu ziņojums ir nosūtīts.' : language === 'ru' ? 'Спасибо! Ваше сообщение отправлено.' : 'Thank you! Your message has been sent.'}
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                  {language === 'lv' ? 'Kļūda nosūtot ziņojumu. Lūdzu, rakstiet tieši uz info@domely.lv vai zvaniet +371 25217990.' : language === 'ru' ? 'Ошибка при отправке. Напишите на info@domely.lv или позвоните +371 25217990.' : 'Error sending message. Please email info@domely.lv or call +371 25217990.'}
                </div>
              )}
            </form>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {language === 'lv' ? 'Tiešā saziņa' : language === 'ru' ? 'Прямая связь' : 'Direct Contact'}
              </h3>
              <div className="space-y-4">
                <a
                  href="mailto:info@domely.lv"
                  className="flex items-center text-gray-700 hover:text-orange-600 transition font-medium"
                >
                  <Mail className="w-5 h-5 mr-3 text-orange-600" />
                  info@domely.lv
                </a>
                <a
                  href="tel:+37125217990"
                  className="flex items-center text-gray-700 hover:text-orange-600 transition font-medium"
                >
                  <Phone className="w-5 h-5 mr-3 text-orange-600" />
                  +371 25217990
                </a>
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-100 p-6 rounded-xl">
              <h4 className="font-semibold text-gray-900 mb-2">
                {language === 'lv' ? 'Ātra atbilde' : language === 'ru' ? 'Быстрый ответ' : 'Quick Response'}
              </h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                {language === 'lv'
                  ? 'Mēs atbildēsim uz Jūsu pieprasījumu 24 stundu laikā darba dienās.'
                  : language === 'ru'
                  ? 'Мы ответим на ваш запрос в течение 24 часов в рабочие дни.'
                  : 'We will respond to your request within 24 hours on business days.'}
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 p-6 rounded-xl flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-gray-700">
                <p className="font-semibold text-gray-900 mb-1">SIA "Domely Property Solutions"</p>
                <p>Reģ. Nr. 40203622120</p>
                <p>BIS pārvaldnieku reģistra Nr. 1821</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GetOffer;
