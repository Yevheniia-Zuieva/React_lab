import React from 'react';

export function Header() {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="logo">
          <span>BookTracker</span>
        </div>
        <ul className="nav-links">
          <li className="active">Головна</li>
          <li>Моя бібліотека</li>
          <li>Користувач</li>
        </ul>
      </div>
    </header>
  );
}