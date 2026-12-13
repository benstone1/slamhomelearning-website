import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Subject from './pages/Subject';
import WorksheetDetail from './pages/WorksheetDetail';
import ParentResources from './pages/ParentResources';
import Videos from './pages/Videos';
import Podcast from './pages/Podcast';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

const NAV_LINKS = [
  { to: '/', key: 'nav.home' },
  { to: '/reading', key: 'nav.reading' },
  { to: '/math', key: 'nav.math' },
  { to: '/videos', key: 'nav.videos' },
  { to: '/podcast', key: 'nav.podcast' },
  { to: '/parent-resources', key: 'nav.parentResources' },
  { to: '/about', key: 'nav.about' },
];

function LanguageToggle({ className = '' }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t('nav.language')}
      className={`inline-flex rounded-full border border-gray-300 bg-white p-0.5 text-sm font-semibold ${className}`}
    >
      {[
        { code: 'en', label: 'EN', name: 'English' },
        { code: 'es', label: 'ES', name: 'Español' },
      ].map((option) => (
        <button
          key={option.code}
          type="button"
          lang={option.code}
          onClick={() => setLang(option.code)}
          aria-pressed={lang === option.code}
          title={option.name}
          className={`rounded-full px-3 py-1 transition-colors ${
            lang === option.code ? 'bg-emerald-600 text-white' : 'text-gray-700 hover:text-emerald-700'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-gray-100 border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <Link to="/" className="flex items-center" onClick={closeMenu}>
            <img 
              src="/images/slam-logo_new.png" 
              alt={t('nav.logoAlt')} 
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-gray-700 hover:text-emerald-600 px-3 py-2 rounded-md font-medium whitespace-nowrap"
              >
                {t(link.key)}
              </Link>
            ))}
            <LanguageToggle className="ml-2" />
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-2">
            <LanguageToggle />
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-emerald-600 focus:outline-none focus:text-emerald-600 p-2"
              aria-label={t('nav.toggleMenu')}
              aria-expanded={isMenuOpen}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-gray-700 hover:text-emerald-600 hover:bg-gray-50 px-3 py-2 rounded-md font-medium"
                  onClick={closeMenu}
                >
                  {t(link.key)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/math" element={<Subject subject="Math" />} />
          <Route path="/reading" element={<Subject subject="Reading" />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/podcast" element={<Podcast />} />
          <Route path="/worksheet/:id" element={<WorksheetDetail />} />
          <Route path="/parent-resources" element={<ParentResources />} />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;
