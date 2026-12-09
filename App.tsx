import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import PaginaServicoBanhoetosa from './pages/PaginaServicoBanhoetosa';
import CronogramaPelagemTosa from './pages/CronogramaPelagemTosa';
import ServicoLimpezaOrelhas from './pages/ServicoLimpezaOrelhas';
import ServicoCorteUnhas from './pages/ServicoCorteUnhas';
import ServicoTaxiDog from './pages/ServicoTaxiDog';
import PetShopUberlandia from './pages/PetShopUberlandia';
import PetShopAclimacaoUberlandia from './pages/PetShopAclimacaoUberlandia';
import PetShopMartaHelenaUberlandia from './pages/PetShopMartaHelenaUberlandia';
import PetShopNossaSenhoraDasGracasUberlandia from './pages/PetShopNossaSenhoraDasGracasUberlandia';
import BlogPage from './pages/BlogPage';
import CaesGrandePorte from './pages/blog/CaesGrandePorte';
import SpitzAlemaoTosa from './pages/blog/SpitzAlemaoTosa';
import PacoteBanhoTosaValeAPena from './pages/blog/PacoteBanhoTosaValeAPena';
import BanhoTosaSpitzAlemaoUberlandia from './pages/BanhoTosaSpitzAlemaoUberlandia';
import BanhoTosaShihTzuUberlandia from './pages/BanhoTosaShihTzuUberlandia';
import BanhoTosaPoodleUberlandia from './pages/BanhoTosaPoodleUberlandia';
import PrivacyPolicy from './pages/PrivacyPolicy';

import CanonicalUrl from './components/CanonicalUrl';

const App: React.FC = () => {
  return (
    <Router>
      <CanonicalUrl />
      <ScrollToTop />
      <div className="min-h-screen flex flex-col overflow-x-hidden">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<AboutPage />} />
            <Route path="/servicos" element={<ServicesPage />} />
            <Route path="/contato" element={<ContactPage />} />
            <Route path="/servico-banho-tosa" element={<PaginaServicoBanhoetosa />} />
            <Route path="/cronograma-pelagem-tosa" element={<CronogramaPelagemTosa />} />
            <Route path="/servico-limpeza-orelhas" element={<ServicoLimpezaOrelhas />} />
            <Route path="/servico-corte-unhas" element={<ServicoCorteUnhas />} />
            <Route path="/servico-taxi-dog" element={<ServicoTaxiDog />} />
            <Route path="/servico-taxdog" element={<Navigate to="/servico-taxi-dog" replace />} />
            <Route path="/pet-shop-uberlandia" element={<PetShopUberlandia />} />
            <Route path="/pet-shop-em-uberlandia" element={<Navigate to="/pet-shop-uberlandia" replace />} />
            <Route path="/pet-shop-bairro-aclimacao-uberlandia" element={<PetShopAclimacaoUberlandia />} />
            <Route path="/pet-shop-aclimacao-uberlandia" element={<Navigate to="/pet-shop-bairro-aclimacao-uberlandia" replace />} />
            <Route path="/pet-shop-bairro-marta-helena-uberlandia" element={<PetShopMartaHelenaUberlandia />} />
            <Route path="/pet-shop-marta-helena-uberlandia" element={<Navigate to="/pet-shop-bairro-marta-helena-uberlandia" replace />} />
            <Route path="/pet-shop-bairro-nossa-senhora-das-gracas-uberlandia" element={<PetShopNossaSenhoraDasGracasUberlandia />} />
            <Route path="/pet-shop-nossa-senhora-das-gracas-uberlandia" element={<Navigate to="/pet-shop-bairro-nossa-senhora-das-gracas-uberlandia" replace />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/caes-de-grande-porte" element={<CaesGrandePorte />} />
            <Route path="/blog/tosa-spitz-alemao-tesoura-subpelo" element={<SpitzAlemaoTosa />} />
            <Route path="/blog/pacote-banho-e-tosa-vale-a-pena" element={<PacoteBanhoTosaValeAPena />} />
            <Route path="/banho-e-tosa-spitz-alemao-uberlandia" element={<BanhoTosaSpitzAlemaoUberlandia />} />
            <Route path="/banho-e-tosa-shih-tzu-uberlandia" element={<BanhoTosaShihTzuUberlandia />} />
            <Route path="/banho-e-tosa-poodle-uberlandia" element={<BanhoTosaPoodleUberlandia />} />
            <Route path="/politica-privacidade" element={<PrivacyPolicy />} />
            {/* Redirecionamentos de conveniência */}
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
};

export default App;