
import React, { useState, useCallback, useEffect } from 'react';
import type { Page } from './types.ts';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import About from './pages/About.tsx';
import Portfolio from './pages/Portfolio.tsx';
import Contact from './pages/Contact.tsx';
import Services from './pages/Services.tsx';
import Chatbot from './components/Chatbot.tsx';

const pageMeta = {
  about: {
    title: 'O Mnie | Portfolio Frontend Developera',
    description: 'Poznaj mnie - pasjonata tworzenia nowoczesnych aplikacji internetowych. Specjalista React, TypeScript i UI/UX Design.',
  },
  portfolio: {
    title: 'Portfolio | Moje Projekty',
    description: 'Przeglądaj portfolio projektów. Aplikacje webowe, mobilne i systemy e-commerce zbudowane przy użyciu najnowszych technologii.',
  },
  services: {
    title: 'Usługi | Oferta Współpracy',
    description: 'Oferta usług frontendowych: tworzenie aplikacji, projektowanie UI/UX, optymalizacja wydajności stron internetowych.',
  },
  contact: {
    title: 'Kontakt | Napisz do Mnie',
    description: 'Skontaktuj się w sprawie współpracy. Formularz kontaktowy, email i telefon. Zapraszam do rozmowy o Twoim projekcie.',
  },
};


const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('about');

  useEffect(() => {
    const meta = pageMeta[currentPage];
    if (meta) {
      document.title = meta.title;
      const descriptionTag = document.querySelector('meta[name="description"]');
      if (descriptionTag) {
        descriptionTag.setAttribute('content', meta.description);
      }
    }
  }, [currentPage]);

  const handleNavClick = useCallback((page: Page) => {
    setCurrentPage(page);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'portfolio':
        return <Portfolio />;
      case 'services':
        return <Services />;
      case 'contact':
        return <Contact />;
      case 'about':
      default:
        return <About />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen text-text-primary">
      <Header currentPage={currentPage} onNavClick={handleNavClick} />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {renderPage()}
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default App;