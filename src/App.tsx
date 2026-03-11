import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Legal from './pages/Legal';
import './i18n';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function SEO({ title, description }: { title?: string; description?: string }) {
  useEffect(() => {
    if (title) {
      document.title = `${title} | 瑞祺佛堂 Enrichment Temple`;
    } else {
      document.title = '瑞祺佛堂 Enrichment Temple';
    }

    if (description) {
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      }
    }
  }, [title, description]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <a
          href="#main-content"
          className="skip-link focus:translate-y-0"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <SEO
                    description="瑞祺佛堂 (Enrichment Temple) - A spiritual center dedicated to the teachings of I-Kuan Tao, promoting harmony and enlightenment."
                  />
                  <Home />
                </>
              }
            />
            <Route
              path="/about"
              element={
                <>
                  <SEO
                    title="關於我們 About Us"
                    description="Learn about Enrichment Temple and the teachings of I-Kuan Tao."
                  />
                  <About />
                </>
              }
            />
            <Route
              path="/contact"
              element={
                <>
                  <SEO
                    title="聯絡我們 Contact Us"
                    description="Contact Enrichment Temple for more information."
                  />
                  <Contact />
                </>
              }
            />
            <Route
              path="/privacy"
              element={
                <>
                  <SEO title="隱私政策 Privacy Policy" description="Privacy policy for richtemple.net" />
                  <Privacy />
                </>
              }
            />
            <Route
              path="/legal"
              element={
                <>
                  <SEO title="法律資訊 Legal Information" description="Legal information and terms of use for richtemple.net" />
                  <Legal />
                </>
              }
            />
          </Routes>
        </main>

        <Footer />
        <CookieConsent />
      </div>
    </Router>
  );
}

export default App;
