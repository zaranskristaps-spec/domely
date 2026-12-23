import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import Home from './pages/Home';
import About from './pages/About';
import Pakalpojumi from './pages/Pakalpojumi';
import GetOffer from './pages/GetOffer';
import Aktualitates from './pages/Aktualitates';
import Kontakti from './pages/Kontakti';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CookiePolicy from './pages/CookiePolicy';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-white">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/par-mums" element={<About />} />
            <Route path="/pakalpojumi" element={<Pakalpojumi />} />
            <Route path="/aktualitates" element={<Aktualitates />} />
            <Route path="/sanemt-piedavajumu" element={<GetOffer />} />
            <Route path="/kontakti" element={<Kontakti />} />
            <Route path="/privatuma-politika" element={<PrivacyPolicy />} />
            <Route path="/sikdatnu-politika" element={<CookiePolicy />} />
          </Routes>
          <Footer />
          <CookieConsent />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
