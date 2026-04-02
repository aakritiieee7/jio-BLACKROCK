import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <div className="premium-container" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          style={{ marginBottom: '2rem' }}
        >
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 1.1, marginBottom: '1.5rem', fontWeight: 900 }}>
            Reclaiming the <span className="gold-text">Frontier</span>
          </h1>
          
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.4rem)', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto 3rem', fontWeight: 400 }}>
            The official 5-year growth strategy for <span style={{ color: '#fff', fontWeight: 600 }}>Jio-BlackRock.</span> Building India’s next financial powerhouse.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button 
              className="cta-primary" 
              style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}
              onClick={() => scrollTo('problem-statement')}
            >
              Our Strategy <ArrowRight size={18} />
            </button>
            <button 
              className="cta-secondary"
              onClick={() => scrollTo('financials')}
            >
              Growth Model
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', opacity: 0.5, cursor: 'pointer' }}
          onClick={() => scrollTo('market-context')}
        >
          <ChevronDown size={32} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
