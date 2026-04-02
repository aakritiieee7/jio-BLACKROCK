
const ProblemStatement = () => {
  return (
    <section id="problem-statement" className="problem-statement" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="premium-container">
        <h2 className="gold-text" style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.2rem' }}>
          Strategic Challenge
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginTop: '3rem' }}>
          <div>
            <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2rem', lineHeight: 1.2 }}>
              The <span style={{ color: 'var(--risk-red)' }}>Acquisition Cost</span> Crisis
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Traditional AMC models face severe scalability barriers. High marketing spends and limited distribution networks make national expansion at low-ticket sizes unsustainable.
            </p>
            
            <div style={{ padding: '1.5rem', borderLeft: '3px solid var(--gold-accent)', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--card-radius)' }}>
              <h4 style={{ color: 'var(--gold-accent)', marginBottom: '0.5rem' }}>Operational Constraints</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Regulatory reforms and retail-oriented caps create a margin squeeze for outdated, high-overhead distribution models.
              </p>
            </div>
          </div>
          
          <div style={{ position: 'relative' }}>
            <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', borderColor: 'var(--gold-accent)', boxShadow: '0 0 30px rgba(197, 160, 89, 0.1)' }}>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>The Mission Problem</p>
              <h3 style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1.1 }}>
                “How do we acquire <span style={{ color: '#fff' }}>tens of millions</span> of investors <span className="gold-text">sustainably?</span>”
              </h3>
            </div>
            
            {/* Visual highlight */}
            <div style={{ position: 'absolute', top: '-10px', right: '-10px', width: '60px', height: '60px', borderRadius: '50%', background: 'var(--gold-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1rem', color: 'black' }}>!</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;
