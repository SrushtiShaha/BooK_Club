import React, { useState } from 'react';
import api from '../utils/api';
import { Search as SearchIcon, Plus, Check } from 'lucide-react';

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [addedBooks, setAddedBooks] = useState({});

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    try {
      const response = await api.get(`/books/search?q=${query}`);
      setResults(response.data);
    } catch (error) {
      console.error('Search failed', error);
    } finally {
      setLoading(false);
    }
  };

  const addToShelf = async (bookId, status) => {
    try {
      await api.post('/shelf', { bookId, status });
      setAddedBooks({ ...addedBooks, [bookId]: status });
    } catch (error) {
      console.error('Failed to add to shelf', error);
    }
  };

  return (
    <div className="page-container animate-fade-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        <div style={{ background: 'var(--accent-color)', padding: '0.5rem', borderRadius: '8px' }}>
          <SearchIcon color="white" size={24} />
        </div>
        <h1>Discover Books</h1>
      </div>

      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
        <input 
          type="text" 
          className="input-field" 
          style={{ flex: 1, padding: '1rem', fontSize: '1.1rem' }}
          placeholder="Search by title or author..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {results.map((book) => (
          <div key={book.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{book.title}</h3>
            <p style={{ fontSize: '0.875rem', marginBottom: '1.5rem' }}>by {book.author}</p>
            
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {addedBooks[book.id] ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-color)', fontSize: '0.875rem', fontWeight: '500', padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)', justifyContent: 'center' }}>
                  <Check size={18} /> Added to {addedBooks[book.id].replace(/_/g, ' ')}
                </div>
              ) : (
                <>
                  <button onClick={() => addToShelf(book.id, 'WANT_TO_READ')} className="btn-secondary" style={{ fontSize: '0.875rem', padding: '0.5rem' }}>
                    <Plus size={16} style={{ marginRight: '0.25rem' }}/> Want to Read
                  </button>
                  <button onClick={() => addToShelf(book.id, 'CURRENTLY_READING')} className="btn-secondary" style={{ fontSize: '0.875rem', padding: '0.5rem' }}>
                    <Plus size={16} style={{ marginRight: '0.25rem' }}/> Currently Reading
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Search;
