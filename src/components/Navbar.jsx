import { Link, useNavigate } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { isAuthenticated, role, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <header style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '68px' }}>
        <Link to="/" className="serif" style={{ fontSize: '1.6rem', letterSpacing: '-0.02em' }}>
          Bookiss
        </Link>

        <nav className="row" style={{ gap: '20px' }}>
          <Link to="/">Browse</Link>
          <Link to="/stores">Bookstores</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy</Link>
          {isAuthenticated && <Link to="/sell">List a Book</Link>}
          {isAuthenticated && <Link to="/dashboard">Dashboard</Link>}
          {isAuthenticated && <Link to="/profile">Profile</Link>}

          <button onClick={toggleTheme} className="btn-outline" aria-label="Toggle theme" style={{ padding: '7px 10px' }}>
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          {isAuthenticated ? (
            <button onClick={handleLogout} className="btn-outline">
              Logout ({role})
            </button>
          ) : (
            <Link to="/auth" className="btn">Sign In</Link>
          )}
        </nav>
      </div>
    </header>
  );
}