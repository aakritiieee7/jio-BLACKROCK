
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { year: '2019', aum: 23 },
  { year: '2020', aum: 26 },
  { year: '2021', aum: 31 },
  { year: '2022', aum: 38 },
  { year: '2023', aum: 52 },
  { year: '2024', aum: 65 },
  { year: '2025', aum: 82.46 }, // Industry target
];

const MarketContext = () => {
  return (
    <section id="market-context" className="market-context">
      <div className="premium-container">
        <h2 className="gold-text" style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.2rem' }}>
          Market Intelligence
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>INDUSTRY AUM</span>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '0.5rem' }}>₹82.46</div>
            <div style={{ color: 'var(--success-green)', fontSize: '0.9rem', fontWeight: 600 }}>Lakh Crore</div>
          </div>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>MONTHLY SIP INFLOWS</span>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '0.5rem' }}>₹28,464</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Crore (Monthly Velocity)</div>
          </div>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>PROVISIONAL AFFLUENCE (2029)</span>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '0.5rem' }}>600M</div>
          </div>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>MARKET PENETRATION</span>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '0.5rem' }}>15-20%</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--gold-accent)' }}>Primary Growth Vertical</div>
          </div>
        </div>

        <div className="chart-container" style={{ height: '400px' }}>
          <h3 style={{ marginBottom: '2rem', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>AMC Growth Projection (Lakh Cr)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorAum" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C5A059" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2D2E42" vertical={false} />
              <XAxis dataKey="year" stroke="#71717A" />
              <YAxis stroke="#71717A" />
              <Tooltip 
                contentStyle={{ background: '#0D0E23', border: '1px solid var(--border-color)', borderRadius: 'var(--card-radius)' }}
                itemStyle={{ color: 'var(--gold-accent)' }}
              />
              <Area type="monotone" dataKey="aum" stroke="#C5A059" fillOpacity={1} fill="url(#colorAum)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default MarketContext;
