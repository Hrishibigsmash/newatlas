import { useState } from 'react';

const CATEGORIES = [
  { value: '', label: 'All Categories' },
  { value: 'business', label: 'Business' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'general', label: 'General' },
  { value: 'health', label: 'Health' },
  { value: 'science', label: 'Science' },
  { value: 'sports', label: 'Sports' },
  { value: 'technology', label: 'Technology' }
];

const COUNTRIES = [
  { value: '', label: 'Global (All)' },
  { value: 'us', label: 'United States' },
  { value: 'gb', label: 'United Kingdom' },
  { value: 'in', label: 'India' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'jp', label: 'Japan' },
  { value: 'cn', label: 'China' },
  { value: 'br', label: 'Brazil' },
  { value: 'ru', label: 'Russia' },
  { value: 'za', label: 'South Africa' },
  { value: 'it', label: 'Italy' },
  { value: 'kr', label: 'South Korea' }
];

export default function NewsSearchBar({ onSearch }) {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [country, setCountry] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ q, category, country });
  };

  return (
    <form onSubmit={handleSubmit} className="news-search-bar" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem', background: 'var(--surface)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
      <div style={{ flex: '1 1 200px' }}>
        <input
          type="text"
          placeholder="Search news..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }}
        />
      </div>
      <div style={{ flex: '1 1 150px' }}>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }}
        >
          {CATEGORIES.map(c => (
            <option key={c.label} value={c.value}>{c.label}</option>
          ))}
        </select>
      </div>
      <div style={{ flex: '1 1 150px' }}>
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }}
        >
          {COUNTRIES.map(c => (
            <option key={c.label} value={c.value}>{c.label}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', whiteSpace: 'nowrap' }}>
        Find News
      </button>
    </form>
  );
}
