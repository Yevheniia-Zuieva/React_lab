import React from 'react';
import { Link } from 'react-router-dom';

export function BookCard({ book, onStatusChange, onToggleFavorite, onDelete  }) {
  const { 
    id,
    title, 
    author, 
    cover, 
    genre, 
    year, 
    rating, 
    status, 
    statusLabel, 
    progress, 
    currentPage, 
    totalPages, 
    description, 
    note,
    isFavorite,
    isCustom
  } = book;
  
  const getActionText = () => {
    if (status === 'want-to-read') return "Почати читати";
    if (status === 'reading') return "Завершити читання";
    return "Читати знову";
  };

  return (
    <div className={`book-card card--${status}`}>
      {/* Показуємо бейдж, якщо книга додана користувачем */}
      {isCustom && <span className="custom-badge">Додана мною</span>}

      <div className="book-main-info">
        <img src={cover} alt={title} className="book-cover-img" />

        <div className="book-text-details">
          <div className="book-header-info">
            <h3 className="title-text">{title}</h3>
            <p className="author-text">{author}, {year} р.</p>
            <span className="genre-badge">{genre}</span>
            
            <div className="book-rating-inline">
              <div className="rating-wrapper">
                <span className="star-symbol">★</span>
                <span className="rating-value">{rating}</span>
              </div>

              {/* Для улюблених */}
              <button 
                className={`btn-favorite-inline ${isFavorite ? 'active' : ''}`}
                onClick={() => onToggleFavorite(id)}
                aria-label={isFavorite ? 'Прибрати з улюблених' : 'Додати до улюблених'}
              >
                {isFavorite ? '❤️' : '♡'} 
              </button>
            </div>
          </div>
        </div>
      </div>
          
      <div className="status-action-row">
         <div className="current-status">
            <span className="status-dot"></span>
            <span className="status-text">{statusLabel}</span>
          </div>
            
          <button 
            className="btn-action-link" 
            onClick={() => onStatusChange(id)}
          >
            {getActionText()} →
          </button>
        </div>

      {/* Кнопка видалення тільки для книг користувача */}
      {isCustom && (
        <div className="delete-area">
          <button className="btn-delete" onClick={() => onDelete(book)}>
            🗑️ Видалити книгу
          </button>
        </div>
      )}

      <p className="book-description">
        {description || "Опис книги відсутній."}
      </p>

      {/* Прогрес показуємо для тих, хто читає або вже прочитав */}
      {(status === 'reading' || status === 'read') && (
        <div className="reading-progress">
          <div className="progress-labels">
            <span>Прогрес</span>
            <span>{progress}%</span>
          </div>
          <div className="progress-track">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          {/* Додамо інформацію про сторінки*/}
          <p className="pages-info">
            {currentPage} з {totalPages} стор.
          </p>
        </div>
      )}

      <div className="card-actions">
        <Link to={`/book/${book.id}`} className="btn-more">Детальніше →</Link>
      </div>

      <div className="notes-area">
        <div className="notes-header-static">
          <span className="notes-label">Моя нотатка:</span>
        </div>
        <div className="note-box">
          {note || "Нотатки ще не додані."}
        </div>
      </div>
    </div>
  );
}