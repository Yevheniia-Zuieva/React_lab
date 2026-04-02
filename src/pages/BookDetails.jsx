import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button } from '../components/ui'; 

const BookDetails = ({ books }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const book = books.find(b => b.id.toString() === id);

  if (!book) {
    return (
      <div className="book-details-container">
        <h2 className="error-title">Книгу не знайдено</h2>
        <Button variant="secondary" onClick={() => navigate('/')}>
          Повернутися до списку
        </Button>
      </div>
    );
  }

  return (
    <main className="main-content container">
      <Button 
        variant="secondary" 
        size="sm" 
        onClick={() => navigate(-1)} 
        className="btn-back"
      >
        ← Назад до списку
      </Button>
      
      <Card className="book-details-page">
        <Card.Body>
          <div className="details-wrapper">
            <div className="details-left">
              <img 
                src={book.cover} 
                alt={book.title} 
                className="details-cover" 
              />
            </div>
            
            <div className="details-right">
              <h1 className="hero-title">{book.title}</h1>
              <h2 className="details-author">{book.author}</h2>
              
              <div className="meta-info">
                <span className="genre-badge">{book.genre}</span>
                <p><strong>Рік видання:</strong> {book.year}</p>
                <p><strong>Рейтинг:</strong> <span className="star-icon">⭐</span> {book.rating}/10</p>
                <p><strong>Статус:</strong> <span>{book.statusLabel}</span></p>
              </div>

              <div className="description-section">
                <h3>Опис книги</h3>
                <p className="description-text">
                  {book.description || "Опис книги відсутній."}
                </p>
              </div>

              {book.note && (
                <div className="notes-area">
                  <span className="notes-label">Моя нотатка:</span>
                  <div className="note-box">
                    {book.note}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card.Body>
      </Card>
    </main>
  );
};

export default BookDetails;