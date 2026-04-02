
import { Database, Zap, Layout, Cpu, ChevronDown } from 'lucide-react';

const ProductStrategy = () => {
    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="product" style={{ background: 'rgba(255,255,255,0.01)', padding: '120px 0' }}>
            <div className="premium-container">
                <h2 className="gold-text" style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.2rem' }}>
                    Product Strategy
                </h2>
                <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '4rem' }}>The Product Funnel</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
                    <div id="product-entry" style={{ width: '100%', maxWidth: '800px', padding: '2.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: 'var(--card-radius)', textAlign: 'center' }}>
                       <div style={{ fontSize: '0.85rem', color: 'var(--gold-accent)', marginBottom: '0.5rem', fontWeight: 700 }}>ENTRY POINT</div>
                       <h4 style={{ fontSize: '1.5rem', fontWeight: 900 }}>MF Lite → Deep Acquisition</h4>
                       <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Simplified index funds with zero complexity for first-time investors.</p>
                    </div>
                    
                    <div style={{ cursor: 'pointer', padding: '1rem', opacity: 0.5 }} onClick={() => scrollTo('product-activation')}>
                        <ChevronDown size={32} color="var(--gold-accent)" />
                    </div>
                    
                    <div id="product-activation" style={{ width: '90%', maxWidth: '720px', padding: '2.5rem', background: 'rgba(255,255,255,0.08)', border: '1px solid var(--border-color)', borderRadius: 'var(--card-radius)', textAlign: 'center' }}>
                         <div style={{ fontSize: '0.85rem', color: 'var(--gold-accent)', marginBottom: '0.5rem', fontWeight: 700 }}>ACTIVATION</div>
                         <h4 style={{ fontSize: '1.5rem', fontWeight: 900 }}>ProFolio → Mid-Tier Growth</h4>
                         <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Algorithm-driven portfolios tailored for specific wealth goals.</p>
                    </div>
                    
                    <div style={{ cursor: 'pointer', padding: '1rem', opacity: 0.5 }} onClick={() => scrollTo('product-monetization')}>
                        <ChevronDown size={32} color="var(--gold-accent)" />
                    </div>
                    
                    <div id="product-monetization" style={{ width: '80%', maxWidth: '640px', padding: '2.5rem', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--gold-accent)', borderRadius: 'var(--card-radius)', textAlign: 'center' }}>
                         <div style={{ fontSize: '0.85rem', color: 'var(--gold-accent)', marginBottom: '0.5rem', fontWeight: 700 }}>PREMIUM MONETIZATION</div>
                         <h4 style={{ fontSize: '1.5rem', fontWeight: 900 }}>SIF → The Moat</h4>
                         <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Exclusive multi-asset thematic funds for long-term wealth compounding.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

const TechnologyLayer = () => {
    return (
        <section id="technology" style={{ padding: '120px 0' }}>
            <div className="premium-container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <div>
                         <h2 className="gold-text" style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.2rem' }}>
                            Technology Layer
                        </h2>
                        <h3 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '2rem', lineHeight: 1.1 }}>Complex Backend → <br/><span className="gold-text">Simple Experience</span></h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                           BlackRock's Aladdin platform + Jio's Data Engine creates a predictive personalization moat.
                        </p>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                         <div className="glass-card" style={{ padding: '1.5rem' }}>
                             <div style={{ color: 'var(--gold-accent)', marginBottom: '1rem' }}><Database size={24} /></div>
                             <h4 style={{ marginBottom: '0.5rem' }}>400+ SIGNALS</h4>
                             <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Analyzing consumption patterns for hyper-personalized offers.</p>
                         </div>
                         <div className="glass-card" style={{ padding: '1.5rem' }}>
                             <div style={{ color: 'var(--gold-accent)', marginBottom: '1rem' }}><Cpu size={24}/></div>
                             <h4 style={{ marginBottom: '0.5rem' }}>ALADDIN POWERED</h4>
                             <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Institutional grade risk management for retail portfolios.</p>
                         </div>
                         <div className="glass-card" style={{ padding: '1.5rem' }}>
                             <div style={{ color: 'var(--gold-accent)', marginBottom: '1rem' }}><Zap size={24} /></div>
                             <h4 style={{ marginBottom: '0.5rem' }}>REAL-TIME ENGINE</h4>
                             <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Micro-optimizations on portfolio drifts with auto-rebalancing.</p>
                         </div>
                         <div className="glass-card" style={{ padding: '1.5rem' }}>
                             <div style={{ color: 'var(--gold-accent)', marginBottom: '1rem' }}><Layout size={24} /></div>
                             <h4 style={{ marginBottom: '0.5rem' }}>ONE-CLICK UX</h4>
                             <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Eliminating technical friction to drive B-30 adoption.</p>
                         </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export { ProductStrategy, TechnologyLayer };
