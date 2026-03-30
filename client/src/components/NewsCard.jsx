import { useState, useEffect } from 'react';

export default function NewsCard({ article }) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const handleEnd = () => setIsPlaying(false);
    window.speechSynthesis.addEventListener('voiceschanged', handleEnd);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', handleEnd);
    };
  }, []);

  const timeAgo = (dateStr) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const toggleReadAloud = (e) => {
    e.preventDefault();
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }
    window.speechSynthesis.cancel(); // Stop any other playing audio
    const text = `${article.title}. ${article.description || ''}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => setIsPlaying(false);
    setIsPlaying(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <a
      href={article.url || '#'}
      target="_blank"
      rel="noopener noreferrer"
      style={{ textDecoration: 'none' }}
    >
      <div className="news-card">
        {article.image && (
          <img
            src={article.image}
            alt={article.title}
            onError={e => e.target.style.display = 'none'}
          />
        )}
        <div className="news-card-body">
          <div className="news-card-source">{article.source?.name || 'News Atlas'}</div>
          <div className="news-card-title">{article.title}</div>
          {article.description && (
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.5rem', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {article.description}
            </p>
          )}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
            <div className="news-card-date" style={{ marginTop: 0 }}>{timeAgo(article.publishedAt)}</div>
            <button 
              onClick={toggleReadAloud}
              title="Read aloud"
              style={{
                background: isPlaying ? 'var(--accent)' : 'transparent',
                color: isPlaying ? '#000' : 'var(--text-subtle)',
                border: '1px solid',
                borderColor: isPlaying ? 'var(--accent)' : 'var(--border)',
                borderRadius: '50%',
                width: '32px', height: '32px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {isPlaying ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </a>
  );
}
