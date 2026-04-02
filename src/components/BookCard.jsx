import React from 'react';
import { Link } from 'react-router-dom';
import { Card, Button } from './ui';

export function BookCard({ book, onStatusChange, onToggleFavorite, onDelete }) {
  const { 
    id, title, author, cover, genre, year, rating, 
    status, statusLabel, progress, currentPage, 
    totalPages, description, note, isFavorite, isCustom 
  } = book;
  
  const getActionText = () => {
    if (status === 'want-to-read') return "Почати читати";
    if (status === 'reading') return "Завершити читання";
    return "Читати знову";
  };

  return (
    <Card hoverable className={`card--${status}`}>
      {isCustom && <span className="custom-badge">ДОДАНА МНОЮ</span>}

      <Card.Body>
        <div className="book-main-info-row">
          
          <div className="book-cover-side">
            <img src={cover} alt={title} className="book-cover-img-small" />
          </div>

          <div className="book-details-side">
            <h3 className="book-card-title">
              {title}
            </h3>
            <p className="book-card-author">
              {author}, {year} р.
            </p>
            <span className="book-card-genre">
              {genre}
            </span>

            <div className="rating-fav-row">
              <div className="rating-wrapper" style={{ fontSize: '0.9rem' }}>
                <span style={{ color: '#facc15' }}>★</span> {rating}
              </div>
              <button className="btn-favorite-icon" onClick={() => onToggleFavorite(id)}>
                {isFavorite ? '❤️' : '♡'}
              </button>
            </div>
          </div>
        </div>

        <div className="status-row">
          <div className="status-info">
            <span className={`status-dot dot--${status}`}></span>
            <span style={{ fontSize: 'var(--font-size-sm)' }}>{statusLabel}</span>
          </div>
          <button className="btn-status-toggle" onClick={() => onStatusChange(id)}>
            {getActionText()} →
          </button>
        </div>

        {isCustom && (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button className="btn-delete-book" onClick={() => onDelete(book)}>
              🗑️ Видалити книгу
            </button>
          </div>
        )}

        <p className="book-card-description">
          {description || "Опис книги відсутній."}
        </p>

        {(status === 'reading' || status === 'read') && (
          <div className="progress-container">
            <div className="progress-header">
              <span>Прогрес</span>
              <span>{progress}%</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="progress-footer">{currentPage} з {totalPages} стор.</p>
          </div>
        )}
      </Card.Body>

      <div className="card-footer-container">
        <Link to={`/book/${id}`} className="full-width-link">
          <Button variant="secondary" size="sm" className="w-100">
            Детальніше →
          </Button>
        </Link>
      </div>

      <div className="notes-section">
        <span className="notes-title">Моя нотатка:</span>
        <div className="note-content-box">
          {note || "Нотатки ще не додані."}
        </div>
      </div>
    </Card>
  );
}