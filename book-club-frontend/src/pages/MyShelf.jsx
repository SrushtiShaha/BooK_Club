import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { User, Target, Book, CheckCircle, Star } from 'lucide-react';

const MyShelf = () => {
  const [shelf, setShelf] = useState([]);
  const [goal, setGoal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [shelfRes, goalRes] = await Promise.all([
          api.get('/shelf/me'),
          api.get('/goals/me').catch(() => ({ data: null }))
        ]);
        setShelf(shelfRes.data);
        setGoal(goalRes.data);
      } catch (error) {
        console.error('Failed to fetch shelf data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const finishedBooks = shelf.filter(b => b.status === 'FINISHED').length;
  const progressPercentage = goal ? Math.min(Math.round((finishedBooks / goal.targetBooks) * 100), 100) : 0;

  const handleUpdateStatus = async (bookId, status) => {
    try {
      const res = await api.patch('/shelf', { bookId, status });
      setShelf(shelf.map(b => b.book.id === bookId ? { ...b, status: res.data.status } : b));
    } catch (e) {
      console.error(e);
    }
  };

  const handleReview = async (bookId, rating, reviewText) => {
    try {
      await api.post('/reviews', { bookId, rating, reviewText });
      alert('Review submitted successfully!');
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) {
    return <div className="page-container" style={{ textAlign: 'center', marginTop: '4rem' }}>Loading your shelf...</div>;
  }

  const renderSection = (status, title, icon) => {
    const books = shelf.filter(b => b.status === status);
    
    return (
      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '1.5rem' }}>
          {icon} {title} ({books.length})
        </h2>
        
        {books.length === 0 ? (
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            No books here yet.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {books.map((item) => (
              <div key={item.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{item.book.title}</h3>
                <p style={{ fontSize: '0.875rem', marginBottom: '1.5rem' }}>by {item.book.author}</p>
                
                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {status !== 'FINISHED' && (
                    <button onClick={() => handleUpdateStatus(item.book.id, 'FINISHED')} className="btn-primary" style={{ fontSize: '0.875rem', padding: '0.5rem' }}>
                      Mark as Finished
                    </button>
                  )}
                  {status === 'WANT_TO_READ' && (
                    <button onClick={() => handleUpdateStatus(item.book.id, 'CURRENTLY_READING')} className="btn-secondary" style={{ fontSize: '0.875rem', padding: '0.5rem' }}>
                      Start Reading
                    </button>
                  )}
                  {status === 'FINISHED' && (
                    <button onClick={() => {
                      const rating = prompt('Rate from 1 to 5:');
                      const text = prompt('Write a brief review:');
                      if (rating && text) handleReview(item.book.id, parseInt(rating), text);
                    }} className="btn-secondary" style={{ fontSize: '0.875rem', padding: '0.5rem' }}>
                      <Star size={16} style={{ marginRight: '0.25rem' }}/> Add Review
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="page-container animate-fade-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        <div style={{ background: 'var(--accent-color)', padding: '0.5rem', borderRadius: '8px' }}>
          <User color="white" size={24} />
        </div>
        <h1>My Reading Profile</h1>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem', display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '50%', border: '4px solid var(--accent-color)', width: '120px', height: '120px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h2 style={{ margin: 0, fontSize: '2rem', color: 'var(--accent-color)' }}>{progressPercentage}%</h2>
        </div>
        <div>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem' }}>
            <Target size={20} color="var(--accent-color)" /> {new Date().getFullYear()} Reading Goal
          </h3>
          {goal ? (
            <p style={{ margin: '0.5rem 0 0 0', fontSize: '1.1rem' }}>
              You've read <strong>{finishedBooks}</strong> out of <strong>{goal.targetBooks}</strong> books.
            </p>
          ) : (
            <div>
              <p style={{ margin: '0.5rem 0 1rem 0' }}>You haven't set a goal for this year.</p>
              <button onClick={async () => {
                const target = prompt('How many books do you want to read this year?');
                if (target) {
                  await api.post('/goals', { year: new Date().getFullYear(), targetBooks: parseInt(target) });
                  window.location.reload();
                }
              }} className="btn-secondary" style={{ fontSize: '0.875rem' }}>Set Goal</button>
            </div>
          )}
        </div>
      </div>

      {renderSection('CURRENTLY_READING', 'Currently Reading', <Book size={24} color="var(--accent-color)" />)}
      {renderSection('WANT_TO_READ', 'Want to Read', <Book size={24} color="var(--accent-color)" />)}
      {renderSection('FINISHED', 'Finished', <CheckCircle size={24} color="var(--accent-color)" />)}

    </div>
  );
};

export default MyShelf;
