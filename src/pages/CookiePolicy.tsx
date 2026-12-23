function CookiePolicy() {
  return (
    <div className="min-h-screen bg-white pt-32 px-6 pb-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Sīkdatņu politika</h1>

        <div className="space-y-6 text-gray-700">
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold">Sabiedrība ar ierobežotu atbildību "Domely Property Solutions"</p>
            <p>Reģistrācijas numurs: 40203622120</p>
            <p>Juridiskā adrese: Mārcienas iela 6-44, Rīga, LV-1035</p>
            <p>E-pasts: info@domely.lv</p>
            <p>Tālrunis: +371 25217990</p>
            <p className="mt-4">Spēkā no 2026. gada 23. janvāra</p>
            <p className="text-sm text-gray-600">(Pēdējo reizi atjaunota: 2026. gada 23. janvāris)</p>
          </div>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Kas ir sīkdatnes?</h2>
            <p>Sīkdatnes (cookies) ir nelielas teksta datnes, ko mūsu tīmekļa vietne (turpmāk – vietne) saglabā Jūsu ierīcē (datorā, telefonā, planšetē), kad Jūs to apmeklējat. Tās palīdz vietnei atcerēties Jūsu iestatījumus, uzlabot funkcionalitāti un analizēt apmeklējumu.</p>
            <p className="mt-3">Sīkdatnes nav vīrusi vai ļaunprātīga programmatūra – tās nevar lasīt datus no Jūsu ierīces vai izmantot tos citur.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Kādas sīkdatnes mēs izmantojam?</h2>
            <p className="mb-3">Mēs izmantojam šādas sīkdatņu kategorijas:</p>

            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Nepieciešamās / tehniskās sīkdatnes</h3>
                <p>Šīs sīkdatnes ir obligātas vietnes pareizai darbībai (piemēram, navigācija, kontakta formas darbība, sesijas uzturēšana).</p>
                <p className="mt-2"><strong>Tiesiskais pamats:</strong> mūsu leģitīmās intereses (VDAR 6.panta 1.f punkts) vai līguma izpilde (ja Jūs aizpildāt formu).</p>
                <p><strong>Piekrišana nav nepieciešama.</strong></p>
                <p><strong>Glabāšanas laiks:</strong> sesijas laikā vai līdz 1 gadam.</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Funkcionālās sīkdatnes</h3>
                <p>Atceras Jūsu izvēles (piemēram, valodu, ja tāda ir).</p>
                <p className="mt-2"><strong>Tiesiskais pamats:</strong> Jūsu piekrišana (varat atteikties).</p>
                <p><strong>Glabāšanas laiks:</strong> līdz 1–2 gadiem.</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Analītiskās sīkdatnes</h3>
                <p>Palīdz saprast, kā lietotāji izmanto vietni (piemēram, Google Analytics). Mēs izmantojam anonimizētus datus (IP adrese maskēta).</p>
                <p className="mt-2"><strong>Tiesiskais pamats:</strong> Jūsu piekrišana (varat atteikties).</p>
                <p><strong>Glabāšanas laiks:</strong> līdz 26 mēnešiem.</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Mārketinga / reklāmas sīkdatnes</h3>
                <p>(Ja izmantojat, piem. Facebook Pixel, Google Ads remarketing) – rāda personalizētus sludinājumus citās vietnēs.</p>
                <p className="mt-2"><strong>Tiesiskais pamats:</strong> Jūsu piekrišana (obligāti jāpiekrīt).</p>
                <p><strong>Glabāšanas laiks:</strong> līdz 1–2 gadiem.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Konkrētas sīkdatnes mūsu vietnē</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 border-b text-left">Sīkdatnes nosaukums</th>
                    <th className="px-4 py-2 border-b text-left">Nolūks</th>
                    <th className="px-4 py-2 border-b text-left">Tips</th>
                    <th className="px-4 py-2 border-b text-left">Glabāšanas laiks</th>
                    <th className="px-4 py-2 border-b text-left">Piegādātājs</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 py-2 border-b">_ga, _gid, _gat</td>
                    <td className="px-4 py-2 border-b">Google Analytics – apmeklējuma statistika</td>
                    <td className="px-4 py-2 border-b">Analītiskā</td>
                    <td className="px-4 py-2 border-b">2 gadi / 24 stundas</td>
                    <td className="px-4 py-2 border-b">Google</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 border-b">PHPSESSID</td>
                    <td className="px-4 py-2 border-b">Sesijas uzturēšana</td>
                    <td className="px-4 py-2 border-b">Nepieciešamā</td>
                    <td className="px-4 py-2 border-b">Sesijas laiks</td>
                    <td className="px-4 py-2 border-b">Vietne</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 border-b">cookieconsent_status</td>
                    <td className="px-4 py-2 border-b">Jūsu piekrišanas saglabāšana bannerim</td>
                    <td className="px-4 py-2 border-b">Nepieciešamā</td>
                    <td className="px-4 py-2 border-b">1 gads</td>
                    <td className="px-4 py-2 border-b">Vietne</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 border-b">_fbp</td>
                    <td className="px-4 py-2 border-b">Facebook Pixel – reklāmas efektivitāte</td>
                    <td className="px-4 py-2 border-b">Mārketinga</td>
                    <td className="px-4 py-2 border-b">3 mēneši</td>
                    <td className="px-4 py-2 border-b">Meta</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Kā pārvaldīt vai dzēst sīkdatnes?</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Jūs varat piekrist vai atteikties no sīkdatnēm mūsu cookie bannerī pirmajā apmeklējuma reizē.</li>
              <li>Varat mainīt izvēli jebkurā laikā, noklikšķinot uz "Sīkdatņu iestatījumi" kājenē.</li>
              <li>
                <strong>Pārlūkprogrammā (Chrome, Firefox, Edge u.c.):</strong>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Bloķēt visas sīkdatnes vai trešo pušu sīkdatnes (iestatījumi → Privātums un drošība).</li>
                  <li>Dzēst sīkdatnes manuāli.</li>
                </ul>
              </li>
            </ul>
            <p className="mt-3 text-orange-600 font-semibold">Ja bloķējat nepieciešamās sīkdatnes – vietne var nedarboties pareizi (piem. kontakta forma neiesniegsies).</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Izmaiņas politikā</h2>
            <p>Mēs varam atjaunināt šo politiku. Jaunākā versija būs pieejama vietnē. Ja izmaiņas ir būtiskas, informēsim bannerī vai e-pastā (ja esat devis piekrišanu).</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Kontakti</h2>
            <p>Jautājumi par sīkdatnēm? Rakstiet: <a href="mailto:info@domely.lv" className="text-blue-600 hover:text-blue-800">info@domely.lv</a> vai zvaniet <a href="tel:+37125217990" className="text-blue-600 hover:text-blue-800">+371 25217990</a>.</p>
          </section>

          <p className="text-center font-semibold text-lg mt-8">Paldies, ka apmeklējat mūsu vietni!</p>
        </div>
      </div>
    </div>
  );
}

export default CookiePolicy;
