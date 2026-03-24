import React from 'react';

export function BookCard({ book }) {
  const { 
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
    note 
  } = book;
  
  return (
    <div className="book-card">
      <div className="book-main-info">
        <img src={cover} alt={title} className="book-cover-img" />

        <div className="book-text-details">
          <div className="book-header-info">
            <h3 className="title-text">{title}</h3>
            <p className="author-text">{author}, {year} р.</p>
            <span className="genre-badge">{genre}</span>
          </div>
          
          <div className="book-rating-container">
            {/* Статичний напис статусу прямо з даних */}
            <span className={`status-tag tag-${status}`}>
              {statusLabel}
            </span>

            <span className="star-symbol">★</span>
            <span className="rating-value">{rating}</span>
          </div>
        </div>
      </div>

      <p className="book-description">
        {description || "Опис книги відсутній."}
      </p>

      {/* Прогрес читання відображається лише для статусу 'reading' */}
      {status === 'reading' && (
        <div className="reading-progress">
          <div className="progress-labels">
            <span>Прогрес</span>
            <span>{progress}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      )}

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