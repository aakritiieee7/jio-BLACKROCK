import { useEffect } from 'react';
import Hero from './sections/Hero';
import MarketContext from './sections/MarketContext';
import ProblemStatement from './sections/ProblemStatement';
import StrategicAlternatives from './sections/StrategicAlternatives';
import CoreInsight from './sections/CoreInsight';
import BharatInvestmentEngine from './sections/BharatInvestmentEngine';
import EcosystemFlywheel from './sections/EcosystemFlywheel';
import { ProductStrategy, TechnologyLayer } from './sections/TechAndProduct';
import { RegulatoryAdvantage, FinancialProjection } from './sections/FinancialsAndRegulation';
import { ImplementationRoadmap, GovernanceAndRisk, TeamSection, CTASection } from './sections/FinalSections';

function App() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    // Basic navigation smooth scroll behavior
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
      anchor.addEventListener('click', function(this: HTMLAnchorElement, e: Event) {
        e.preventDefault();
        const targetId = this.getAttribute('href')?.substring(1);
        const targetElement = document.getElementById(targetId || '');
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }, []);

  return (
    <>
      <div className="gradient-bg" />
      
      {/* Navigation Header */}
      <nav style={{ position: 'fixed', top: 0, width: '100%', padding: '1.5rem 2rem', zIndex: 100, backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div style={{ fontSize: '1.2rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }} onClick={() => scrollTo('top')}>
            <span className="gold-text">JIO</span><span style={{ fontWeight: 300, fontSize: '1rem', opacity: 0.5 }}>|</span><span style={{ color: '#fff' }}>BLACKROCK</span>
         </div>
         <div style={{ display: 'none', gap: '2rem', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1rem' }} className="md-flex">
            <a href="#market-context" style={{ textDecoration: 'none', color: '#fff' }}>MARKET</a>
            <a href="#investment-engine" style={{ textDecoration: 'none', color: '#fff' }}>ARCHITECTURE</a>
            <a href="#ecosystem" style={{ textDecoration: 'none', color: '#fff' }}>INTEGRATION</a>
            <a href="#roadmap" style={{ textDecoration: 'none', color: '#fff' }}>TIMELINE</a>
         </div>
         <button className="cta-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.7rem' }} onClick={() => scrollTo('roadmap')}>STRATEGY 2030</button>
      </nav>

      <main id="top">
        <Hero />
        <MarketContext />
        <ProblemStatement />
        <StrategicAlternatives />
        <CoreInsight />
        <BharatInvestmentEngine />
        <EcosystemFlywheel />
        <ProductStrategy />
        <TechnologyLayer />
        <RegulatoryAdvantage />
        <FinancialProjection />
        <ImplementationRoadmap />
        <GovernanceAndRisk />
        <TeamSection />
        <CTASection />
      </main>

      {/* Add responsive styles directly to head */}
      <style>{`
        @media (min-width: 768px) {
          .md-flex { display: flex !important; }
        }
        
        @media (max-width: 640px) {
           section { padding: 60px 0; }
        }

        /* Custom Scrollbar */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: var(--primary-deep); }
        ::-webkit-scrollbar-thumb { background: var(--gold-accent); border-radius: 10px; }
      `}</style>
    </>
  );
}

export default App;
