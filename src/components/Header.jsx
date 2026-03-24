import React from 'react';

export function Header({ setView, counts, onLibraryClick, currentSort }) {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="logo" onClick={() => setView('home')} style={{cursor: 'pointer'}}>
          <span>BookTracker</span>
        </div>
        <nav className="nav-links">
          {/* Якщо currentSort дорівнює null — значить ми на головній */}
          <button 
            onClick={() => setView('home')} 
            className={currentSort === null ? 'active' : ''}
          >
            Головна
          </button>
          
          {/* Якщо currentSort дорівнює 'library' — значить ми в бібліотеці */}
          <button 
            onClick={onLibraryClick} 
            className={currentSort === 'library' ? 'active' : ''}
          >
            Моя бібліотека
            <span className="total-badge">{counts.all}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}