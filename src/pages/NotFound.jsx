import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <main className="main-content container not-found-page">
      <div className="api-error-card not-found-card">
        <div className="error-icon not-found-icon">🔍</div>
        <h2 className="error-title">404 — Сторінку не знайдено</h2>
        <p className="error-hint">
          Схоже, ви зайшли в розділ бібліотеки, якого ще не існує, 
          або посилання застаріло.
        </p>
        <Link to="/" className="btn-retry no-underline mt-20">
          Повернутися на головну
        </Link>
      </div>
    </main>
  );
};

export default NotFound;