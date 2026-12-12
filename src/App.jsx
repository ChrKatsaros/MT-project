import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import PageTransition from './components/PageTransition';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FourthSection from './components/FourthSection';

import Home from './components/Home';
import About from './components/About';
import Experiences from './components/Experiences';
import Protocol from './components/Protocol';
import Gallery from './components/Gallery';
import Guides from './components/Guides';
import Application from './components/Application';
import Rates from './components/Rates';

import AgeWarning from './components/AgeWarning';
import Underage from './components/Underage';

function NotFound() {
  return (
    <>
      <title>Page Not Found | Tabitha Thorne</title>
      <meta name="robots" content="noindex, follow" />
      <main style={{
        minHeight: '65vh',
        padding: '135px 24px 80px',
        boxSizing: 'border-box',
        background: '#0a0a0a',
        color: 'white',
        textAlign: 'center',
      }}>
        <h1>Page Not Found</h1>
        <p>The page you requested could not be found.</p>
        <Link to="/" style={{ color: 'white', textDecoration: 'underline' }}>
          Return to Home
        </Link>
      </main>
    </>
  );
}

export function AppContent() {
  const location = useLocation();
  const isUnderagePage = location.pathname.replace(/\/+$/, '') === '/underage';
  const [ageVerified, setAgeVerified] = useState(false);

  useEffect(() => {
    try {
      setAgeVerified(sessionStorage.getItem('tabitha-age-verified') === 'true');
    } catch {
      setAgeVerified(false);
    }
  }, []);

  return (
    <>
      {!isUnderagePage && !ageVerified && (
        <AgeWarning onVerified={() => setAgeVerified(true)} />
      )}

      <div
        aria-hidden={!isUnderagePage && !ageVerified}
        inert={!isUnderagePage && !ageVerified}
        style={!isUnderagePage && !ageVerified
          ? { visibility: 'hidden', pointerEvents: 'none' }
          : undefined}
      >
      {!isUnderagePage && <Navbar />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />

          <Route
            path="/about"
            element={
              <PageTransition>
                <About />
              </PageTransition>
            }
          />

          <Route
            path="/experiences"
            element={
              <PageTransition>
                <Experiences />
              </PageTransition>
            }
          />

          <Route
            path="/protocol"
            element={
              <PageTransition>
                <Protocol />
              </PageTransition>
            }
          />

          <Route
            path="/gallery"
            element={
              <PageTransition>
                <Gallery />
              </PageTransition>
            }
          />

          <Route
            path="/guides"
            element={
              <PageTransition>
                <Guides />
              </PageTransition>
            }
          />

          <Route
            path="/application"
            element={
              <PageTransition>
                <Application />
              </PageTransition>
            }
          />

          <Route
            path="/rates"
            element={
              <PageTransition>
                <Rates />
              </PageTransition>
            }
          />

          <Route
            path="/underage"
            element={
              <PageTransition>
                <Underage />
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFound />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>

      {!isUnderagePage && <FourthSection />}
      {!isUnderagePage && <Footer />}
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
