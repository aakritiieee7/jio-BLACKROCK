import { motion } from 'framer-motion';
import { RefreshCw, Smartphone, CreditCard, ShieldCheck, Zap } from 'lucide-react';

const nodes = [
    { icon: <Smartphone size={20} />, label: 'Jio Finance app' },
    { icon: <CreditCard size={20} />, label: 'Jio Payments Bank' },
    { icon: <ShieldCheck size={20} />, label: 'Allianz Jio' },
    { icon: <Zap size={20} />, label: 'Jio Credit' },
    { icon: <RefreshCw size={20} />, label: 'BC Network' }
];

const EcosystemFlywheel = () => {
    return (
        <section id="ecosystem" style={{ textAlign: 'center', overflow: 'hidden', padding: '120px 0' }}>
            <div className="premium-container">
                <h2 className="gold-text" style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.2rem' }}>
                    Integrated Ecosystem
                </h2>
                <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '6rem' }}>Strategic Synergy</h3>
                
                <div style={{ position: 'relative', width: 'min(500px, 90vw)', height: 'min(500px, 90vw)', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {/* Pulsing orbital ring */}
                    <motion.div 
                        animate={{ rotate: 360 }} 
                        transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
                        style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '50%', border: '1px dashed var(--gold-accent)', opacity: 0.15 }} 
                    />
                    
                    {/* Main Core */}
                    <div style={{ zIndex: 10 }}>
                        <motion.div 
                            animate={{ scale: [1, 1.05, 1] }} 
                            transition={{ repeat: Infinity, duration: 4 }}
                            style={{ 
                                width: 'min(160px, 30vw)', 
                                height: 'min(160px, 30vw)', 
                                borderRadius: '50%', 
                                background: 'linear-gradient(135deg, #FFDFB4, #C5A059)', 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center', 
                                color: '#000', 
                                fontWeight: 900, 
                                fontSize: '0.75rem',
                                padding: '10px',
                                textAlign: 'center',
                                boxShadow: '0 0 50px rgba(197, 160, 89, 0.3)',
                                border: '4px solid rgba(13, 14, 35, 1)'
                            }}
                        >
                           JIO BLACKROCK
                        </motion.div>
                    </div>
                    
                    {/* Orbital Nodes */}
                    {nodes.map((node, i) => {
                        const angle = (i * 360) / nodes.length - 90; // Start at top
                        const radius = 45; // percentage radius
                        
                        return (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                style={{ 
                                    position: 'absolute', 
                                    top: `${50 + Math.sin((angle * Math.PI) / 180) * radius}%`, 
                                    left: `${50 + Math.cos((angle * Math.PI) / 180) * radius}%`, 
                                    transform: 'translate(-50%, -50%)',
                                    background: 'rgba(13, 14, 35, 0.8)', 
                                    backdropFilter: 'blur(12px)', 
                                    border: '1px solid var(--border-color)', 
                                    width: 'min(120px, 25vw)', 
                                    borderRadius: 'var(--card-radius)', 
                                    padding: '1rem 0.5rem', 
                                    textAlign: 'center', 
                                    zIndex: 5,
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                                }}
                            >
                                <div style={{ color: 'var(--gold-accent)', marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>{node.icon}</div>
                                <div style={{ fontSize: '0.7rem', fontWeight: 700, lineHeight: 1.2, color: '#fff' }}>{node.label}</div>
                            </motion.div>
                        );
                    })}
                </div>
                
                <p style={{ marginTop: '5rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '5rem auto 0', fontSize: '0.9rem' }}>
                   The flywheel accelerates with every new user, reducing CAC and increasing LTV through seamless cross-sell.
                </p>
            </div>
            
            <style>{`
                @media (max-width: 480px) {
                    #ecosystem .premium-container h3 { font-size: 1.8rem; }
                    #ecosystem .nodes-container { width: 300px; height: 300px; }
                }
            `}</style>
        </section>
    );
};

export default EcosystemFlywheel;
