import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Main from './components/Main'; 
import { booksData as initialBooks } from './data/booksData';
import AddBookForm from './components/AddBookForm';
import BookDetails from './pages/BookDetails'; 
import About from './pages/About';           
import NotFound from './pages/NotFound'
import Layout from './components/Layout';
import { ThemeProvider } from './context/ThemeContext';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'reading', 'read', 'want-to-read', 'favorite'
  const [sortBy, setSortBy] = useState(null);  // 'genre', 'rating-desc', 'rating-asc'
  const [showForm, setShowForm] = useState(false);
  const [bookToDelete, setBookToDelete] = useState(null);

  // ХУК ДЛЯ ЗАВАНТАЖЕННЯ
  useEffect(() => {
    const savedBooks = localStorage.getItem('book-tracker-data'); // Унікальний ключ — ВИМОГА №1
    if (savedBooks) {
      setBooks(JSON.parse(savedBooks));
    } else {
      setBooks(initialBooks);
    }
  }, []); 

  // ХУК ДЛЯ ЗБЕРЕЖЕННЯ
  useEffect(() => {
    if (books.length > 0) {
      localStorage.setItem('book-tracker-data', JSON.stringify(books));
    }
  }, [books]);

  // ФІЛЬТРАЦІЯ 
  let processedBooks = books.filter(book => {
    if (filter === 'all') return true;
    if (filter === 'favorite') return book.isFavorite;
    return book.status === filter;
  });

  // СОРТУВАННЯ ЗА РЕЙТИНГОМ
  if (sortBy === 'rating-desc') {
    processedBooks.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'rating-asc') {
    processedBooks.sort((a, b) => a.rating - b.rating);
  }

  // ГРУПУВАННЯ ДЛЯ "МОЄЇ БІБЛІОТЕКИ" (за статусами)
  let libraryGroups = null;
  if (sortBy === 'library') {
    libraryGroups = processedBooks.reduce((acc, book) => {
      const s = book.status;
      if (!acc[s]) acc[s] = [];
      acc[s].push(book);
      return acc;
    }, { 'reading': [], 'read': [], 'want-to-read': [] });
  }

  // ГРУПУВАННЯ ЗА ЖАНРОМ (для загального перегляду)
  let groupedBooks = null;
  if (sortBy === 'genre') {
    groupedBooks = processedBooks.reduce((acc, book) => {
      const g = book.genre;
      if (!acc[g]) acc[g] = [];
      acc[g].push(book);
      return acc;
    }, {});
  }

  // Функція для перемикання рейтингу (циклічно: від > до < і навпаки)
  const toggleRatingSort = () => {
    setSortBy(prev => (prev === 'rating-desc' ? 'rating-asc' : 'rating-desc'));
  };

  // Рахуємо кількість для бейджів на кнопках
  const counts = {
    all: books.length,
    reading: books.filter(b => b.status === 'reading').length,
    read: books.filter(b => b.status === 'read').length,
    want: books.filter(b => b.status === 'want-to-read').length,
    fav: books.filter(b => b.isFavorite).length
  };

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

  //Додавання книги через форму
  const addBook = (newBookData) => {
    const newBook = {
      ...newBookData, 
      id: Date.now(),
      isCustom: true
    };

    setBooks(prev => [newBook, ...prev]); 
    setShowForm(false);
  };

  // Функція, яка відкриває попередження
  const confirmDelete = (book) => {
    setBookToDelete(book);
  };

  // Функція, яка виконує саме видалення
  const executeDelete = () => {
    if (bookToDelete) {
      setBooks(prev => prev.filter(b => b.id !== bookToDelete.id));
      setBookToDelete(null); // Закриваємо вікно
    }
  };

  const headerProps = {
    counts,
    currentSort: sortBy,
    setView: () => { setSortBy(null); setFilter('all'); },
    onLibraryClick: () => { setSortBy('library'); setFilter('all'); },
    onAddClick: () => setShowForm(true)
  };

  return (
    <ThemeProvider>
    <div className="app-container">

      <Routes>
        <Route path="/" element={<Layout headerProps={headerProps} />}>
        
        <Route index element={
          <Main 
            books={processedBooks}
            groupedBooks={groupedBooks}
            libraryGroups={libraryGroups}
            currentFilter={filter}
            currentSort={sortBy}
            counts={counts}
            onFilterChange={setFilter}
            onSortChange={setSortBy}
            onToggleRating={toggleRatingSort}
            onStatusChange={handleStatusChange} 
            onToggleFavorite={handleToggleFavorite}
            onDeleteBook={confirmDelete}
          />
        } />

        <Route path="books" element={
          <Main 
            books={processedBooks}
            groupedBooks={groupedBooks}
            libraryGroups={libraryGroups}
            currentFilter={filter}
            currentSort={sortBy}
            counts={counts}
            onFilterChange={setFilter}
            onSortChange={setSortBy}
            onToggleRating={toggleRatingSort}
            onStatusChange={handleStatusChange} 
            onToggleFavorite={handleToggleFavorite}
            onDeleteBook={confirmDelete}
          /> 
        } />

        <Route path="book/:id" element={<BookDetails books={books} />} />

        <Route path="about" element={<About />} />

        <Route path="library" element={<Navigate to="/books" replace />} />

        <Route path="*" element={<NotFound />} />
        </Route>
    </Routes>

      {showForm && (
        <AddBookForm 
          onAdd={addBook} 
          onClose={() => setShowForm(false)} 
        />
      )}

      {bookToDelete && (
        <div className="modal-overlay">
          <div className="confirm-modal">
            <h3>Видалити книгу?</h3>
            <p>Ви впевнені, що хочете видалити <strong>"{bookToDelete.title}"</strong>?</p>
            <p className="warning-text">Цю дію неможливо буде скасувати.</p>
            
            <div className="confirm-buttons">
              <button className="btn-cancel" onClick={() => setBookToDelete(null)}>
                Скасувати
              </button>
              <button className="btn-confirm-delete" onClick={executeDelete}>
                Так, видалити
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </ThemeProvider>
  );
}

export default App;