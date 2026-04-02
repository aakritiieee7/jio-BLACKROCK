import { motion } from 'framer-motion';
import { UserPlus, Power, DollarSign, ChevronRight } from 'lucide-react';

const phases = [
  {
    id: 'phase-1',
    nextId: 'phase-2',
    title: 'Phase 1: Scale Acquisition',
    icon: <UserPlus color="var(--gold-accent)" />,
    items: ['Network Assisted Onboarding', 'Simplified Product Entry', 'Low-ticket ₹100 Access'],
    color: '#3B82F6'
  },
  {
    id: 'phase-2',
    nextId: 'phase-3',
    title: 'Phase 2: Portfolio Lifecycle',
    icon: <Power color="var(--gold-accent)" />,
    items: ['ProFolio Value Attribution', 'Automated Wealth Transition', 'Integrated Customer Dashboard'],
    color: '#8B5CF6'
  },
  {
    id: 'phase-3',
    nextId: 'ecosystem',
    title: 'Phase 3: Ecosystem Value',
    icon: <DollarSign color="var(--gold-accent)" />,
    items: ['Thematic Long-term Funds', 'Bundled Protection + Credit', 'Proprietary Alternative Access'],
    color: '#10B981'
  }
];

const BharatInvestmentEngine = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="investment-engine" style={{ background: 'rgba(255,255,255,0.01)', padding: '120px 0' }}>
      <div className="premium-container">
        <h2 className="gold-text" style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.2rem' }}>
          Operational Architecture
        </h2>
        <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '4rem' }}>Strategic Workflow Integration</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', position: 'relative' }}>
          {phases.map((phase, index) => (
             <motion.div 
               key={index} 
               id={phase.id}
               initial={{ opacity: 0, x: -20 }} 
               whileInView={{ opacity: 1, x: 0 }} 
               viewport={{ once: true }}
               transition={{ delay: index * 0.2 }}
               className="glass-card" 
               style={{ 
                   padding: '2.5rem', 
                   display: 'flex', 
                   gap: '2rem', 
                   alignItems: 'center', 
                   flexWrap: 'wrap',
                   transition: 'border-color 0.3s ease'
               }}
             >
                <div style={{ padding: '1.5rem', borderRadius: 'var(--card-radius)', background: 'rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  {phase.icon}
                </div>
                <div style={{ flex: 1 }}>
                   <h4 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: phase.color }}>{phase.title}</h4>
                   <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                     {phase.items.map((item, idx) => (
                        <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', padding: '0.5rem 1rem', borderRadius: '100px', fontSize: '0.85rem' }}>
                          {item}
                        </div>
                     ))}
                   </div>
                </div>
                
                <div 
                    style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        cursor: 'pointer',
                        padding: '1rem',
                        borderRadius: '50%',
                        transition: 'background 0.3s ease',
                        opacity: 0.6
                    }} 
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '0.6'}
                    onClick={() => scrollTo(phase.nextId)}
                    title={`Proceed to ${phase.nextId.replace('-', ' ')}`}
                >
                    <ChevronRight size={32} color="var(--gold-accent)" />
                </div>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BharatInvestmentEngine;
