import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import { BookOpen, LogOut, Sun, Moon, Search, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="glass-panel" style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: '1rem 2rem',
      marginBottom: '2rem',
      borderRadius: '0 0 16px 16px',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'var(--text-primary)' }}>
        <div style={{ background: 'var(--accent-color)', padding: '0.5rem', borderRadius: '8px' }}>
          <BookOpen color="white" size={24} />
        </div>
        <h2 style={{ margin: 0, fontSize: '1.5rem', letterSpacing: '-0.5px' }}>Book Club</h2>
      </Link>

      {user && (
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link to="/" style={{ color: isActive('/') ? 'var(--accent-color)' : 'var(--text-secondary)', textDecoration: 'none', fontWeight: isActive('/') ? '600' : '500', transition: 'color 0.2s ease' }}>
            Feed
          </Link>
          <Link to="/search" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: isActive('/search') ? 'var(--accent-color)' : 'var(--text-secondary)', textDecoration: 'none', fontWeight: isActive('/search') ? '600' : '500', transition: 'color 0.2s ease' }}>
            <Search size={18} /> Search
          </Link>
          <Link to="/shelf" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: isActive('/shelf') ? 'var(--accent-color)' : 'var(--text-secondary)', textDecoration: 'none', fontWeight: isActive('/shelf') ? '600' : '500', transition: 'color 0.2s ease' }}>
            <UserIcon size={18} /> My Shelf
          </Link>
        </div>
      )}

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button onClick={toggleTheme} className="btn-secondary" style={{ padding: '0.5rem', borderRadius: '50%', display: 'flex' }}>
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        {user ? (
          <button onClick={logout} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}>
            <LogOut size={18} /> <span style={{ fontSize: '0.875rem' }}>Logout</span>
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/login" className="btn-secondary" style={{ textDecoration: 'none' }}>Login</Link>
            <Link to="/register" className="btn-primary" style={{ textDecoration: 'none' }}>Sign Up</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
