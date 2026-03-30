import { useState, useEffect } from 'react';
import WorldMap from '../components/WorldMap';
import CountrySearch from '../components/CountrySearch';
import NewsCard from '../components/NewsCard';
import { SkeletonCard } from '../components/LoadingSkeleton';
import { getFeaturedNews, searchNews } from '../services/api';
import NewsSearchBar from '../components/NewsSearchBar';


export default function HomePage() {
  const [news, setNews] = useState([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const [lastClicked, setLastClicked] = useState(null);

  useEffect(() => {
    document.title = 'News Atlas — Explore the World';
    getFeaturedNews()
      .then(setNews)
      .catch(() => setNews([]))
      .finally(() => setNewsLoading(false));
  }, []);

  return (
    <main className="main-content page-wrapper">
      {/* Hero */}
      <div className="hero">
        <h1 className="hero-title">
          Explore the World<br />
          One Click at a Time
        </h1>
        <p className="hero-subtitle">
          Click any country on the map to instantly discover its latest news,
          live weather, currency rates, and key facts.
        </p>
        <CountrySearch />
      </div>

      {/* Map */}
      <div className="container" style={{ marginBottom: '3rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <h2 className="section-title" style={{ marginBottom: 0 }}>Interactive World Map</h2>
        </div>
        {lastClicked && (
          <div style={{ marginBottom: '0.75rem', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
            Last explored: {lastClicked}
          </div>
        )}
        <WorldMap onCountryClick={(code, name) => setLastClicked(name)} />
      </div>

      {/* Featured News / Search */}
      <div className="container" style={{ marginBottom: '4rem' }}>
        <h2 className="section-title">Global Headlines</h2>
        <p className="section-sub">Latest stories from around the world or search custom news</p>
        
        <NewsSearchBar onSearch={async (filters) => {
          setNewsLoading(true);
          try {
            const results = await searchNews(filters.q, filters.category, filters.country);
            setNews(results);
          } catch (e) {
            setNews([]);
          }
          setNewsLoading(false);
        }} />

        <div className="news-grid">
          {newsLoading
            ? Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)
            : news.slice(0, 9).map((article, i) => (
                <NewsCard key={i} article={article} />
              ))
          }
        </div>
      </div>
    </main>
  );
}
