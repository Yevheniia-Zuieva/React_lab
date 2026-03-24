import React from 'react';
import { BookCard } from './BookCard';
import { booksData } from '../data/booksData';

const Main = () => {
  return (
    <main className="main-content container">
      {/* Привітальна секція */}
      <section className="welcome-section">
            <div className="title-group">
            <h1 className="hero-title">Мої книги</h1>
            <p className="hero-subtitle">Ваша колекція та прогрес читання</p>
            </div>
        </section>
      
      {/* Сітка книг */}
      <div className="book-grid">
        {booksData.map((book) => (
          <BookCard 
            key={book.id} 
            book={book} 
          />
        ))}
      </div>
    </main>
  );
};

export default Main;