# Domely.lv — Mājaslapas projekts (React + Vite + Firebase Hosting + GitHub Actions)

Atjaunināta un optimizēta **SIA "Domely Property Solutions"** mājaslapa, saglabājot jūsu oriģinālo dizainu, visas īstās bildes un funkcionalitāti (ieskaitot `E-vide` saiti un Supabase `send-offer-email` formas integrāciju), bez "Made in Bolt" birkas.

## Galvenie uzlabojumi šajā versijā
- **Noņemtas visas Bolt.new pēdas:** izdzēsta `.bolt` mape, nomainīta `og:image` saite no `bolt.new` uz `domely.lv/og-image.png`, pievienots Domely `favicon.svg`, `robots.txt`, `sitemap.xml` un `LocalBusiness` JSON-LD.
- **Pievienots 2027. gada ALTUM raksts sadaļā "Aktualitātes"** (LV, RU un EN valodās) ar subsīdiju tabulu, nosacījumiem, izmaksu piemēru un CTA pogu — atvērts kā jaunākais raksts augšpusē, saglabājot arī abus iepriekšējos rakstus.
- **Sākumlapa (`Home`):** saglabāta oriģinālā ēkas saulrieta bilde un 3 pīlāri (ar uzlabotu lasāmību uz jebkura ekrāna), pievienots BIS reģ. Nr. `1821` uzraksts, **Saņemt piedāvājumu** un **Aktualitātes: ALTUM 2027** pogas, rekvizītu/kontaktu josla un jaunākās aktualitātes baneris.
- **Izlabotas kritiskas teksta kļūdas:**
  - RU un EN sadaļā **Par mums** izlabots palikušais šablona nosaukums `"Home in"` uz `SIA "Domely Property Solutions"` (BIS Nr. `1821`).
  - Izlabota drukas kļūda `Ektrotīklu` → `Elektrotīklu` un punkts pēdiņās `"Domely Property Solutions."`.
  - Vienotas zīmola oranžās pogas un akcenti formā un sīkdatņu joslā (iepriekš bija zili).
- **Optimizētas bildes:** `Nora.png` (9,1 MB → 189 KB) un sākumlapas fona bilde (1,2 MB → 200 KB) — lapa telefonā ielādējas 10x ātrāk.
- **Pievienota BUJ sadaļa** ("Kā nomainīt mājas apsaimniekotāju?") sadaļā **Pakalpojumi** un paplašināta piedāvājuma forma (tālrunis, ēkas adrese, dzīvokļu skaits).

## Palaišana (GitHub + Firebase Hosting)

1. Izveido bezmaksas **GitHub** repozitoriju (piem., `domely-lv`) un augšupielādē šos failus `main` zarā.
2. GitHub repozitorijā (*Settings → Secrets and variables → Actions*) pievieno šādus **Secrets**:
   - `FIREBASE_PROJECT_ID` — tavs Firebase projekta ID
   - `FIREBASE_SERVICE_ACCOUNT` — Firebase servisa konta JSON
   - `VITE_SUPABASE_URL` — tava esošā Supabase projekta adrese (no iepriekšējā `.env`)
   - `VITE_SUPABASE_ANON_KEY` — tava esošā Supabase `anon` atslēga (no iepriekšējā `.env`)
3. Pēc katra atjauninājuma `main` zarā **GitHub Actions** automātiski uzbūvēs `dist/` un publicēs lapu uz **Firebase Hosting**.
4. NIC.LV panelī nomaini **tikai** `A` (`domely.lv`) un `CNAME` (`www.domely.lv`) ierakstus uz Firebase norādītajiem — e-pasta (`MX`, `SPF`, `DKIM`) un Resend (`send.domely.lv`, `resend._domainkey`, `_dmarc`) ierakstus atstāj neskartus!
