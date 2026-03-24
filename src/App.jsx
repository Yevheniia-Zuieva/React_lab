import React, { useState } from 'react';
import { Header } from './components/Header';
import Main from './components/Main'; 
import { Footer } from './components/Footer';
import { booksData as initialBooks } from './data/booksData';
import './App.css';

function App() {
  const [books, setBooks] = useState(initialBooks);

  // Циклічна зміна статусу
  const handleStatusChange = (id) => {
    setBooks((prevBooks) =>
      prevBooks.map((book) => {
        if (book.id === id) {
          // Якщо було "Хочу прочитати" -> стає "Читаю"
          if (book.status === 'want-to-read') {
            const startProgress = Math.round((book.currentPage / book.totalPages) * 100) || 0;
            return { 
              ...book, 
              status: 'reading', 
              statusLabel: 'Читаю', 
              progress: startProgress 
            };
          } 
          // Якщо було "Читаю" -> стає "Прочитано"
          else if (book.status === 'reading') {
            return { 
              ...book, 
              status: 'read', 
              statusLabel: 'Прочитано', 
              progress: 100,
              currentPage: book.totalPages // прирівнюємо сторінки
            };
          } 
          // Якщо було "Прочитано" -> скидаємо в "Хочу прочитати"
          else {
            return { 
              ...book, 
              status: 'want-to-read', 
              statusLabel: 'Хочу прочитати', 
              progress: 0,
              currentPage: 0 
            };
          }
        }
        return book;
      })
    );
  };

  // Перемикання "Улюблені" (Like/Unlike)
  const handleToggleFavorite = (id) => {
      setBooks((prevBooks) =>
        prevBooks.map((book) =>
          book.id === id ? { ...book, isFavorite: !book.isFavorite } : book
        )
      );
  };

  return (
    <div className="app-container">
      <Header/>
      <Main 
        books={books} 
        onStatusChange={handleStatusChange} 
        onToggleFavorite={handleToggleFavorite}
        />
      <Footer />
    </div>
  );
}

export default App;