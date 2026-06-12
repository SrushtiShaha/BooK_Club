import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Activity, Book, Star } from 'lucide-react';

const Feed = () => {
  const [feedItems, setFeedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const response = await api.get('/feed');
        setFeedItems(response.data);
      } catch (error) {
        console.error('Failed to fetch feed', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeed();
  }, []);

  if (loading) {
    return <div className="page-container" style={{ textAlign: 'center', marginTop: '4rem' }}>Loading your feed...</div>;
  }

  return (
    <div className="page-container animate-fade-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        <div style={{ background: 'var(--accent-color)', padding: '0.5rem', borderRadius: '8px' }}>
          <Activity color="white" size={24} />
        </div>
        <h1>Your Social Feed</h1>
      </div>

      {feedItems.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
          <p>It's quiet here. Go to the Search page to find books, or follow some friends!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {feedItems.map((item, index) => (
            <div key={index} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <Book size={32} color="var(--accent-color)" />
              </div>
              
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>{item.username}</strong> 
                  {item.actionType === 'REVIEWED' ? ' reviewed ' : ' is '}
                  {item.actionType !== 'REVIEWED' && <span style={{ textTransform: 'lowercase', fontWeight: '500' }}>{item.actionType.replace(/_/g, ' ')} </span>}
                </p>
                
                <h3 style={{ margin: '0.5rem 0 0.25rem 0', fontSize: '1.25rem' }}>{item.bookTitle}</h3>
                <p style={{ margin: '0 0 1rem 0', fontSize: '0.875rem' }}>by {item.bookAuthor}</p>

                {item.actionType === 'REVIEWED' && (
                  <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '0.5rem' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill={i < item.rating ? 'var(--accent-color)' : 'none'} color={i < item.rating ? 'var(--accent-color)' : 'var(--text-secondary)'} />
                      ))}
                    </div>
                    <p style={{ margin: 0, fontStyle: 'italic' }}>"{item.reviewText}"</p>
                  </div>
                )}
                
                <p style={{ margin: '1rem 0 0 0', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {new Date(item.timestamp).toLocaleDateString()} at {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Feed;
