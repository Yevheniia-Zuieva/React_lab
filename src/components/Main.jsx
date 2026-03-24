import React from 'react';
import { BookCard } from './BookCard';
import BookList from './BookList';

const Main = ({ books }) => {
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
      <BookList items={books} />
    </main>
  );
};

export default Main;