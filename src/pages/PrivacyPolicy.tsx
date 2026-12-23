import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations/translations';

function PrivacyPolicy() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="min-h-screen bg-white pt-32 px-6 pb-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Privātuma politika</h1>

        <div className="space-y-6 text-gray-700">
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold">Sabiedrība ar ierobežotu atbildību "Domely Property Solutions"</p>
            <p>Reģistrācijas numurs: 40203622120</p>
            <p>Juridiskā adrese: Mārcienas iela 6-44, Rīga, LV-1035</p>
            <p className="mt-4">Spēkā no 2026. gada 23. janvāra</p>
            <p className="text-sm text-gray-600">(Pēdējo reizi atjaunota: 2026. gada 23. janvāris)</p>
          </div>

          <p>Mēs cienām jūsu privātumu un apstrādājam personas datus atbilstoši Eiropas Savienības Vispārīgajai datu aizsardzības regulai (VDAR), Fizisko personu datu apstrādes likumam un citiem Latvijas normatīvajiem aktiem.</p>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Kas mēs esam un kā sazināties ar mums</h2>
            <p><strong>Pārzinis:</strong> SIA "Domely Property Solutions"</p>
            <p><strong>Adrese:</strong> Mārcienas iela 6-44, Rīga, LV-1035</p>
            <p><strong>E-pasts:</strong> info@domely.lv</p>
            <p><strong>Tālrunis:</strong> +371 25217990</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Kādus personas datus mēs apstrādājam</h2>
            <p className="mb-3">Mēs apstrādājam šādus personas datus:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Vārds, uzvārds</li>
              <li>Kontakta informācija (tālruņa numurs, e-pasta adrese)</li>
              <li>Īpašuma adrese un kadastra numurs (ja attiecas uz pakalpojumu)</li>
              <li>Darījuma veids un detaļas (piemēram, pirkums, pārdošana, īre, konsultācija)</li>
              <li>Saziņas vēsture (e-pasti, zvani, pieteikumi mājaslapā)</li>
              <li>IP adrese, pārlūkprogrammas dati un mājaslapas lietošanas dati (cookies, Google Analytics u.c.)</li>
              <li>Bankas konta numurs (tikai, ja veicat maksājumus par pakalpojumiem)</li>
            </ul>
            <p className="mt-3">Mēs neapstrādājam sensitīvus datus (veselības, rases, reliģijas u.tml. datus).</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Kā mēs iegūstam jūsu datus</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Tieši no jums (aizpildot pieteikumu, zvanot, rakstot e-pastu, noslēdzot līgumu)</li>
              <li>No publiskiem avotiem (piemēram, zemesgrāmata, uzņēmumu reģistrs – tikai publiski pieejama informācija)</li>
              <li>No mūsu mājaslapas (kontakta forma, pieteikums apskatei)</li>
              <li>No sadarbības partneriem (piemēram, bankas, notāri, ja tas nepieciešams darījumam)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Kādam nolūkam mēs apstrādājam datus</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Lai sniegtu nekustamā īpašuma starpniecības, konsultāciju, novērtēšanas, īres vai pārdošanas pakalpojumus</li>
              <li>Lai sagatavotu un noslēgtu līgumus</li>
              <li>Lai sazinātos ar jums par pakalpojumu piedāvājumiem un aktualitātēm</li>
              <li>Lai izpildītu normatīvo aktu prasības (grāmatvedība, nodokļi, AML prasības)</li>
              <li>Lai uzlabotu mājaslapas darbību un analizētu apmeklējumu (statistika)</li>
              <li>Lai aizsargātu mūsu likumiskās intereses (piemēram, prasījumu izskatīšana)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Juridiskais pamats datu apstrādei</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Līguma noslēgšana un izpilde (VDAR 6.panta 1.b punkts)</li>
              <li>Likumiskas prasības izpilde (VDAR 6.panta 1.c punkts)</li>
              <li>Likumiskas intereses (VDAR 6.panta 1.f punkts) – piemēram, efektīva saziņa, pakalpojumu kvalitātes nodrošināšana</li>
              <li>Jūsu piekrišana (ja attiecas, piemēram, mārketinga sūtījumi) – VDAR 6.panta 1.a punkts</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Cik ilgi mēs glabājam datus</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Līguma izpildes laikā + 10 gadi pēc līguma beigām (grāmatvedības un nodokļu prasības)</li>
              <li>Pieteikumi bez līguma – līdz 1 gadam</li>
              <li>Mārketinga saziņa – līdz piekrišanas atsaukšanai</li>
              <li>Mājaslapas statistikas dati – parasti līdz 26 mēnešiem (Google Analytics noklusējums)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Kam mēs nododam jūsu datus</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Valsts iestādēm (nodokļu dienests, zemesgrāmata u.c.), ja tas noteikts likumā</li>
              <li>Sadarbības partneriem (notāri, advokāti, bankas, vērtētāji, fotogrāfi) – tikai darījuma nodrošināšanai</li>
              <li>IT pakalpojumu sniedzējiem (mājaslapas uzturēšana, e-pasta serviss, mākoņglabātuves) – tikai Eiropas Savienībā vai ar atbilstošiem drošības pasākumiem</li>
            </ul>
            <p className="mt-3">Mēs nepārdodam jūsu datus trešajām personām mārketinga nolūkos</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Jūsu tiesības</h2>
            <p className="mb-3">Jums ir tiesības:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Pieprasīt piekļuvi saviem datiem</li>
              <li>Labot neprecīzus datus</li>
              <li>Dzēst datus (ja nav juridiska pienākuma tos glabāt)</li>
              <li>Ierobežot apstrādi</li>
              <li>Atsaukt piekrišanu (ja apstrāde balstīta uz piekrišanu)</li>
              <li>Iebilst pret apstrādi (piemēram, tiešā mārketinga nolūkos)</li>
              <li>Saņemt datus strukturētā formātā (pārnēsājamība)</li>
            </ul>
            <p className="mt-3">Lai īstenotu tiesības, rakstiet uz info@domely.lv vai zvaniet +371 25217990. Mēs atbildēsim 1 mēneša laikā.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Sūdzības</h2>
            <p>Ja uzskatāt, ka jūsu datu apstrāde pārkāpj normatīvos aktus, varat iesniegt sūdzību Datu valsts inspekcijai:</p>
            <p><strong>www.dvi.gov.lv</strong></p>
            <p><strong>E-pasts:</strong> pasts@dvi.gov.lv</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Izmaiņas politikā</h2>
            <p>Mēs varam atjaunināt šo politiku. Jaunākā versija vienmēr būs pieejama mūsu mājaslapā.</p>
          </section>

          <p className="text-center font-semibold text-lg mt-8">Paldies, ka uzticaties mums!</p>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
