import { motion } from 'framer-motion';
import { Target, TrendingDown, RefreshCcw } from 'lucide-react';

const CoreInsight = () => {
  return (
    <section id="core-insight" style={{ background: 'var(--primary-deep)', textAlign: 'center', overflow: 'hidden' }}>
      <div className="premium-container">
        <h2 className="gold-text" style={{ fontSize: '0.9rem', marginBottom: '3rem', textTransform: 'uppercase', letterSpacing: '0.2rem' }}>
          CORE INSIGHT
        </h2>
        
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
          <h3 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '3rem', margin: '0 auto', maxWidth: '1000px' }}>
            “Internalize the <span className="gold-text">Last Mile</span> using <span style={{ color: '#fff' }}>Jio’s BC Network.</span>”
          </h3>
        </motion.div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2.5rem', marginTop: '4rem', textAlign: 'left' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ width: '40px', height: '40px', background: 'rgba(197, 160, 89, 0.1)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
              <Target color="var(--gold-accent)" />
            </div>
            <div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#fff' }}>50,000+ BC Network</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Leveraging the existing Business Correspondent infrastructure for deep physical footprint across B-30 districts.
              </p>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
             <div style={{ width: '40px', height: '40px', background: 'rgba(197, 160, 89, 0.1)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
              <TrendingDown color="var(--gold-accent)" />
            </div>
            <div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#fff' }}>Lower Marginal CAC</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Converting high fixed marketing costs into low variable commissions through human-led assisted onboarding.
              </p>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ width: '40px', height: '40px', background: 'rgba(197, 160, 89, 0.1)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
              <RefreshCcw color="var(--gold-accent)" />
            </div>
            <div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#fff' }}>Cross-sell Economics</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Jio connectivity + BlackRock investments + Jio Finance Credit create a sticky ecosystem for every investor.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreInsight;
