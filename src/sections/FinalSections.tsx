import { motion } from 'framer-motion';
import { Shield, Users, Download, FileText } from 'lucide-react';

const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
};

const ImplementationRoadmap = () => {
    return (
        <section id="roadmap" style={{ background: 'rgba(255,255,255,0.01)' }}>
            <div className="premium-container">
                 <h2 className="gold-text" style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.2rem' }}>
                    Strategic Timeline
                </h2>
                <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '4rem' }}>Operational Implementation</h3>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', padding: '2rem 0' }}>
                    {[
                        { year: 'Year 1', label: 'Integration', desc: 'Core infrastructure deployment + National retail launch.' },
                        { year: 'Year 2', label: 'Expansion', desc: 'Scale of BC network to 50,000+ touchpoints.' },
                        { year: 'Year 3', label: 'Optimization', desc: 'Advanced ProFolio engine and SIP automation.' },
                        { year: 'Year 4', label: 'Convergence', desc: 'Full lifecycle integration with Jio Finance Ecosystem.' },
                        { year: 'Year 5', label: 'Market Leadership', desc: 'Achievement of 15% penetration and AUM dominance.' }
                    ].map((item, i) => (
                        <motion.div 
                            key={i} 
                            initial={{ opacity: 0, y: 20 }} 
                            whileInView={{ opacity: 1, y: 0 }} 
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card" 
                            style={{ padding: '2rem', textAlign: 'center' }}
                        >
                            <div style={{ fontSize: '0.85rem', color: 'var(--gold-accent)', fontWeight: 800 }}>{item.year}</div>
                            <h4 style={{ fontSize: '1.2rem', margin: '0.5rem 0', fontWeight: 900 }}>{item.label}</h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const GovernanceAndRisk = () => {
    return (
        <section id="governance">
            <div className="premium-container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                    <div>
                         <h2 className="gold-text" style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.2rem' }}>
                            Governance & Risk
                        </h2>
                        <h3 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '2rem' }}>Regulatory Compliance Architecture</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <Shield color="var(--gold-accent)" />
                                <div>
                                    <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Data Integrity (DPDP Standard)</h4>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Ensuring localized data handling and explicit national user consent.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <Users color="var(--gold-accent)" />
                                <div>
                                    <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Strategic Governance Council</h4>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Dual-oversight to maintain global institutional standards.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="glass-card" style={{ padding: '2rem' }}>
                         <h4 style={{ marginBottom: '1.5rem', color: 'var(--gold-accent)', fontSize: '0.9rem', textTransform: 'uppercase' }}>Mitigation Framework</h4>
                         <table className="data-table">
                            <thead>
                                <tr><th>Risk Factor</th><th>Mitigation Protocol</th></tr>
                            </thead>
                            <tbody style={{ fontSize: '0.8rem' }}>
                                <tr><td>Market Volatility</td><td>Dynamic Portfolio Rebalancing</td></tr>
                                <tr><td>Churn Velocity</td><td>Engagement Led Retention</td></tr>
                                <tr><td>Cyber Security</td><td>Institutional Grade Aladdin Shield</td></tr>
                                <tr><td>Regulatory Delta</td><td>Real-time Compliance Engine</td></tr>
                            </tbody>
                         </table>
                    </div>
                </div>
            </div>
        </section>
    );
};

const TeamSection = () => {
    return (
        <section id="team" style={{ background: 'rgba(255,255,255,0.01)' }}>
            <div className="premium-container">
                 <h2 className="gold-text" style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.2rem', textAlign: 'center' }}>
                    Leadership
                </h2>
                <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '5rem', textAlign: 'center' }}>Strategy Architects</h3>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem' }}>
                     {['Swikriti Singh', 'Harshita Bhardwaj', 'Aakriti Rajhans'].map((name, i) => (
                         <div key={i} className="glass-card" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
                              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #1A237E, #121212)', margin: '0 auto 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--gold-accent)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--gold-accent)' }}>
                                {name.split(' ').map(n=>n[0]).join('')}
                              </div>
                              <h4 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: '0.5rem' }}>{name}</h4>
                              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1rem' }}>Global Relationship & Strategy</p>
                         </div>
                     ))}
                </div>
                
                <div style={{ textAlign: 'center', marginTop: '6rem' }}>
                     <div style={{ fontSize: '0.9rem', color: 'var(--gold-accent)', marginBottom: '1.5rem', fontWeight: 800 }}>CORE MISSION</div>
                     <h3 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 900, maxWidth: '1000px', margin: '0 auto', lineHeight: 1.1 }}>
                        “Jio-BlackRock doesn’t compete. <br/>It <span className="gold-text">redefines</span> the market.”
                     </h3>
                </div>
            </div>
        </section>
    );
};

const CTASection = () => {
    return (
        <section id="cta" style={{ position: 'relative', background: 'radial-gradient(circle at center, #1A1C3B 0%, #0D0E23 100%)' }}>
             <div className="premium-container" style={{ textAlign: 'center' }}>
                 <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                     <h4 style={{ marginBottom: '1rem', color: 'var(--gold-accent)' }}>PREPARED FOR SCALE</h4>
                     <h2 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 900, marginBottom: '3rem' }}>Join the <span className="gold-text">Evolution</span></h2>
                     
                     <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button 
                            className="cta-primary" 
                            style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
                            onClick={() => scrollTo('roadmap')}
                        >
                            <Download size={20} /> VIEW FULL ROADMAP
                        </button>
                        <button 
                            className="cta-secondary" 
                            style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
                            onClick={() => scrollTo('top')}
                        >
                            <FileText size={20} /> ACCESS STRATEGY HUB
                        </button>
                     </div>
                 </motion.div>
                 
                 <footer style={{ marginTop: '8rem', padding: '2rem', borderTop: '1px solid var(--border-color)', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
                    <div>© 2026 Jio-BlackRock Management. Developed by Team Dominators (IGDTUW).</div>
                    <div style={{ display: 'flex', gap: '2rem' }}>
                        <span onClick={() => scrollTo('top')} style={{ cursor: 'pointer' }}>Strategic Roadmap: Reclaiming the Frontier</span>
                        <span onClick={() => scrollTo('financials')} style={{ cursor: 'pointer' }}>Official Growth 2030 Portfolio</span>
                    </div>
                 </footer>
             </div>
        </section>
    );
};

export { ImplementationRoadmap, GovernanceAndRisk, TeamSection, CTASection };
