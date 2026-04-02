import { motion } from 'framer-motion';
import { XCircle, CheckCircle } from 'lucide-react';

const StrategicAlternatives = () => {
  return (
    <section id="strategic-alternatives" style={{ paddingBottom: '150px' }}>
      <div className="premium-container">
        <h2 className="gold-text" style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.2rem' }}>
          Competitive Positioning
        </h2>
        
        <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '3rem', textAlign: 'center' }}>
          Optimizing Sustainable Reach
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {/* Fintech Lite */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card" style={{ padding: '2.5rem' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
               <h4 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Aggregator-Only</h4>
               <XCircle color="var(--risk-red)" />
             </div>
             <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
               <li style={{ marginBottom: '1rem' }}>- Low CAC but high churn risk</li>
               <li style={{ marginBottom: '1rem' }}>- Limited trust for B-30 entry</li>
               <li style={{ marginBottom: '1rem' }}>- Narrow unit economics per user</li>
             </ul>
          </motion.div>
          
          {/* Traditional Distribution */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="glass-card" style={{ padding: '2.5rem' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
               <h4 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Legacy Branching</h4>
               <XCircle color="var(--risk-red)" />
             </div>
             <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
               <li style={{ marginBottom: '1rem' }}>- High trust but unsustainable CAC</li>
               <li style={{ marginBottom: '1rem' }}>- Severe geographical limitations</li>
               <li style={{ marginBottom: '1rem' }}>- High operational overhead</li>
             </ul>
          </motion.div>
          
          {/* Ecosystem Hybrid */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="glass-card" style={{ padding: '2.5rem', border: '1px solid var(--gold-accent)', background: 'rgba(197, 160, 89, 0.05)' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
               <h4 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gold-accent)' }}>Ecosystem Integration</h4>
               <CheckCircle color="var(--success-green)" />
             </div>
             <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
               <li style={{ marginBottom: '1rem', color: '#fff' }}>- Utilizing 50k+ BC network</li>
               <li style={{ marginBottom: '1rem', color: '#fff' }}>- Optimized marginal reach cost</li>
               <li style={{ marginBottom: '1rem', color: '#fff' }}>- Human-enabled digital trust</li>
             </ul>
             <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <span className="gold-text" style={{ fontSize: '0.9rem', fontWeight: 800 }}>PROPRIETARY ADVANTAGE ✅</span>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StrategicAlternatives;
