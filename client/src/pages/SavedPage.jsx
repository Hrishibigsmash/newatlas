import { useEffect, useState } from 'react';
import { getSavedCountries, removeSavedCountry } from '../services/api';
import { Link } from 'react-router-dom';
import { Spinner } from '../components/LoadingSkeleton';

export default function SavedPage() {
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Saved Countries — News Atlas';
    fetchSaved();
  }, []);

  const fetchSaved = async () => {
    setLoading(true);
    try {
      const data = await getSavedCountries();
      setSaved(data);
    } catch (err) {
      console.error('Failed to fetch saved:', err);
    }
    setLoading(false);
  };

  const handleRemove = async (code) => {
    try {
      await removeSavedCountry(code);
      setSaved(prev => prev.filter(c => c.countryCode !== code));
    } catch (err) {
      console.error('Failed to remove:', err);
    }
  };

  if (loading) return (
    <main className="main-content page-wrapper">
      <div className="container" style={{ padding: '4rem 1.5rem' }}>
        <Spinner />
      </div>
    </main>
  );

  return (
    <main className="main-content page-wrapper">
      <div className="section">
        <div className="container">
          <div className="hero-eyebrow">// YOUR COLLECTION</div>
          <h1 className="section-title">Saved Countries</h1>
          <p className="section-sub">Quick access to your most explored destinations</p>

          {saved.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📍</div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Your map is empty</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                You haven't saved any countries yet. Explore the map and click the heart icon.
              </p>
              <Link to="/" className="btn btn-primary">Start Exploring</Link>
            </div>
          ) : (
            <div className="grid-3">
              {saved.map(country => (
                <div key={country.countryCode} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Link to={`/country/${country.countryCode}`} style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{country.countryName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>
                      {country.countryCode}
                    </div>
                  </Link>
                  <button 
                    onClick={() => handleRemove(country.countryCode)}
                    className="btn btn-ghost"
                    style={{ padding: '0.4rem', borderRadius: '50%', minWidth: '32px', height: '32px', color: 'var(--danger)' }}
                    title="Remove from saved"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
