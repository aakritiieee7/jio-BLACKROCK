import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { label: 'Year 1', aum: 17800 },
  { label: 'Year 2', aum: 80000 },
  { label: 'Year 3', aum: 320000 },
  { label: 'Year 4', aum: 750000 },
  { label: 'Year 5', aum: 1200000 },
];

const RegulatoryAdvantage = () => {
    return (
        <section id="regulatory" style={{ background: 'rgba(255,255,255,0.01)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
            <div className="premium-container" style={{ textAlign: 'center' }}>
                <h2 className="gold-text" style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.2rem' }}>
                    Regulatory Moat
                </h2>
                
                <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 0' }}>
                     <h3 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, marginBottom: '3rem', lineHeight: 1.1 }}>
                        Regulation as a <br/><span className="gold-text">Competitive Advantage.</span>
                     </h3>
                     
                     <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', textAlign: 'left' }}>
                         <div className="glass-card" style={{ padding: '2rem' }}>
                             <h4 style={{ color: 'var(--gold-accent)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>BER FRAMEWORK</h4>
                             <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Driving long-term operational efficiency and transparency as a core market moat.</p>
                         </div>
                         <div className="glass-card" style={{ padding: '2rem' }}>
                             <h4 style={{ color: 'var(--gold-accent)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>MARKET ACCESS</h4>
                             <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Utilizing simplified norms to aggressively acquire national retail scale.</p>
                         </div>
                         <div className="glass-card" style={{ padding: '2rem' }}>
                             <h4 style={{ color: 'var(--gold-accent)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>ENTRY BARRIERS</h4>
                             <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Creating scale efficiency barriers for legacy high-overhead commission models.</p>
                         </div>
                     </div>
                </div>
            </div>
        </section>
    );
};

const FinancialProjection = () => {
    return (
        <section id="financials">
            <div className="premium-container">
                 <h2 className="gold-text" style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.2rem' }}>
                    Growth Targets
                </h2>
                 <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '3rem' }}>Operational AUM Acceleration (₹ Cr)</h3>
                 
                 <div style={{ height: '450px', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--card-radius)', padding: '2rem', border: '1px solid var(--border-color)' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2D2E42" />
                            <XAxis dataKey="label" stroke="#71717A" />
                            <YAxis stroke="#71717A" />
                            <Tooltip 
                                cursor={{ fill: 'rgba(197, 160, 89, 0.05)' }} 
                                contentStyle={{ background: '#0D0E23', border: '1px solid var(--border-color)', borderRadius: 'var(--card-radius)' }}
                            />
                            <Bar dataKey="aum" radius={[4, 4, 0, 0]}>
                                {data.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 4 ? 'var(--gold-accent)' : 'rgba(197, 160, 89, 0.3)'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                 </div>
                 
                 <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                     <div style={{ textAlign: 'center' }}>
                         <div style={{ fontSize: '2rem', fontWeight: 800 }}>15%</div>
                         <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Market Penetration Goal</div>
                     </div>
                     <div style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: '2rem', fontWeight: 800 }}>₹12L Cr</div>
                          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Year 5 AUM Target</div>
                     </div>
                     <div style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: '2rem', fontWeight: 800 }}>70x</div>
                          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Projected Reach Multiplier</div>
                     </div>
                 </div>
            </div>
        </section>
    );
};

export { RegulatoryAdvantage, FinancialProjection };
