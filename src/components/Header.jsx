import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export function Header({ setView, counts, onLibraryClick, currentSort, onAddClick }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={`app-header ${theme}`}>
      <div className="header-content">
        <Link to="/" className="logo" onClick={() => setView('home')} style={{cursor: 'pointer'}}>
          <span>BookTracker</span>
        </Link>

        <nav className="nav-links">
          {/* Якщо currentSort дорівнює null — значить ми на головній */}
          <NavLink 
            to="/" 
            end 
            onClick={() => setView('home')} 
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Головна
          </NavLink>
          
          {/* Якщо currentSort дорівнює 'library' — значить ми в бібліотеці */}
          <NavLink 
            to="/books" 
            onClick={onLibraryClick} 
            className={currentSort === 'library' ? 'active' : ''}
          >
            Моя бібліотека
            <span className="total-badge">{counts.all}</span>
          </NavLink>

          <button onClick={onAddClick} className="add-btn">+ Додати книгу</button>
        
          <NavLink to="/about">
            Про застосунок
          </NavLink>

          <div className="header-actions">
          <button onClick={toggleTheme} className="theme-toggle-btn">
            {theme === 'light' ? '🌙 Нічна тема' : '☀️ Світла тема'}
          </button>
        </div>

        </nav>

      </div>
    </header>
  );
}