import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const BookDetails = ({ books }) => {
  const { id } = useParams();

  const navigate = useNavigate();

  const book = books.find(b => b.id.toString() === id);

  if (!book) return <div className="container">Книгу не знайдено</div>;

  return (
    <main className="main-content container">
      <button onClick={() => navigate(-1)} className="btn-action-link" style={{marginBottom: '20px'}}>← Назад до списку</button>
      
      <div className="book-details-page">
        <div className="details-left">
          <img src={book.cover} alt={book.title} className="details-cover" />
        </div>
        
        <div className="details-right">
          <h1 className="hero-title">{book.title}</h1>
          <h2 className="author-text" style={{fontSize: '1.5rem'}}>{book.author}</h2>
          
          <div className="meta-info">
            <span className="genre-badge">{book.genre}</span>
            <p><strong>Рік видання:</strong> {book.year}</p>
            <p><strong>Рейтинг:</strong> ⭐ {book.rating}/10</p>
            <p><strong>Статус:</strong> {book.statusLabel}</p>
          </div>

          <div className="description-section">
            <h3>Опис книги</h3>
            <p style={{lineHeight: '1.8', color: 'var(--text-main)'}}>{book.description}</p>
          </div>

          {book.note && (
            <div className="notes-area">
              <span className="notes-label">Моя нотатка:</span>
              <div className="note-box">{book.note}</div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default BookDetails;