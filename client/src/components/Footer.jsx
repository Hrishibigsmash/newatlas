import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div style={{ marginBottom: '0.5rem' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path><path d="M2 12h20"></path></svg>
          News<span style={{ color: 'var(--accent)' }}>Atlas</span>
        </span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
        <Link to="/" style={{ color: 'var(--text-subtle)' }}>Home</Link>
        <Link to="/markets" style={{ color: 'var(--text-subtle)' }}>Markets</Link>
        <Link to="/saved" style={{ color: 'var(--text-subtle)' }}>Saved</Link>
        <Link to="/about" style={{ color: 'var(--text-subtle)' }}>About</Link>
        <Link to="/contact" style={{ color: 'var(--text-subtle)' }}>Contact</Link>
      </div>
      <div style={{ color: 'var(--text-subtle)' }}>
        © {new Date().getFullYear()} News Atlas — Global Intelligence & Live Data
      </div>
    </footer>
  );
}
