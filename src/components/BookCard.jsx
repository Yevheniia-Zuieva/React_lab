import React from 'react';

export function BookCard({ book }) {
  return (
    <div className="book-card">
      <div className="book-main-info">
        <img src={book.cover} alt={book.title} className="book-cover-img" />

        <div className="book-text-details">
          <div className="book-header-info">
            <h3 className="title-text">{book.title}</h3>
            <p className="author-text">{book.author}, {book.year} р.</p>
            <span className="genre-badge">{book.genre}</span>
          </div>
          
          <div className="book-rating-container">
            {/* Статичний напис статусу прямо з даних */}
            <span className={`status-tag tag-${book.status}`}>
              {book.statusLabel}
            </span>

            <span className="star-symbol">★</span>
            <span className="rating-value">{book.rating}</span>
          </div>
        </div>
      </div>

      <p className="book-description">
        {book.description || "Опис книги відсутній."}
      </p>

      {/* Прогрес читання відображається лише для статусу 'reading' */}
      {book.status === 'reading' && (
        <div className="reading-progress">
          <div className="progress-labels">
            <span>Прогрес</span>
            <span>{book.progress}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${book.progress}%` }}></div>
          </div>
        </div>
      )}

      <div className="notes-area">
        <div className="notes-header-static">
          <span className="notes-label">Моя нотатка:</span>
        </div>
        <div className="note-box">
          {book.note || "Нотатки ще не додані."}
        </div>
      </div>
    </div>
  );
}