import { useCallback, useEffect, useState } from 'react';
import { Navbar, type AppView } from './components/Navbar';
import { Hero } from './components/Hero';
import { PainSolutions } from './components/PainSolutions';
import { Methodology } from './components/Methodology';
import { UseCases } from './components/UseCases';
import { LeadCaptureSection } from './components/LeadCaptureSection';
import { LeadsDashboard } from './components/leads/LeadsDashboard';
import { Footer } from './components/Footer';
import { SITE_CONFIG } from './config/siteConfig';

function resolveViewFromHash(): AppView {
  return window.location.hash === '#/leads' ? 'leads' : 'landing';
}

export function App() {
  const [activeView, setActiveView] = useState<AppView>(() => resolveViewFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      setActiveView(resolveViewFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectLanding = useCallback((sectionId?: string) => {
    setActiveView('landing');
    if (sectionId) {
      window.history.pushState(null, '', `#${sectionId}`);
      requestAnimationFrame(() => {
        const element = document.getElementById(sectionId);
        element?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectLeads = useCallback(() => {
    setActiveView('leads');
    if (window.location.hash !== '#/leads') {
      window.location.hash = '#/leads';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#11212F] text-white">
      <Navbar
        activeView={activeView}
        onSelectLanding={handleSelectLanding}
        onSelectLeads={handleSelectLeads}
      />

      <main className="flex-1">
        {activeView === 'leads' ? (
          <LeadsDashboard
            onNavigateToForm={() => handleSelectLanding(SITE_CONFIG.contactSectionId)}
          />
        ) : (
          <>
            <Hero />
            <PainSolutions />
            <Methodology />
            <UseCases />
            <LeadCaptureSection />
          </>
        )}
      </main>

      <Footer
        activeView={activeView}
        onSelectLanding={handleSelectLanding}
        onSelectLeads={handleSelectLeads}
      />
    </div>
  );
}

export default App;
