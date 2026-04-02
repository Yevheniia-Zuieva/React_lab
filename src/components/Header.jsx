import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Button } from './ui';

export function Header({ setView, counts, onLibraryClick, currentSort, onAddClick }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="app-header">
      <div className="header-content">
        <Link to="/" className="logo" onClick={() => setView('home')} style={{cursor: 'pointer'}}>
          <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>
            BookTracker
          </span>
        </Link>

        <nav className="nav-links">
          <NavLink 
            to="/" 
            end 
            onClick={() => setView('home')} 
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Головна
          </NavLink>
          
          <NavLink 
            to="/books" 
            onClick={onLibraryClick} 
            className={currentSort === 'library' ? 'active' : ''}
          >
            Моя бібліотека
            <span className="total-badge" style={{ backgroundColor: 'var(--color-primary-light)' }}>
              {counts.all}
            </span>
          </NavLink>

          <Button variant="primary" size="sm" onClick={onAddClick}>
            + Додати книгу
          </Button>
        
          <NavLink to="/about">
            Про застосунок
          </NavLink>

          <div className="header-actions">
            <Button variant="secondary" size="sm" onClick={toggleTheme}>
              {theme === 'light' ? '🌙 Нічна тема' : '☀️ Світла тема'}
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}