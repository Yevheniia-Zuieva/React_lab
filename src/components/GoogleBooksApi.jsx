import React, { useState, useEffect } from 'react';

const GoogleBooksApi = () => {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        // Запит до Google Books API 
        const response = await fetch('https://www.googleapis.com/books/v1/volumes?q=2025+2026+best+books&orderBy=relevance&printType=books&maxResults=10&langRestrict=uk');
        
        // Перевірка response.ok 
        if (!response.ok) {
          throw new Error(`Помилка сервера: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Google Books повертає об'єкт, де масив книг лежить у полі "items"
        if (data.items) {
          setBooks(data.items);
        } else {
          throw new Error("Книг за таким запитом не знайдено");
        }
      } catch (err) {
        // Обробка помилок через try/catch 
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBooks();
  }, []); // Порожній масив залежностей 

  // СТАН ЗАВАНТАЖЕННЯ
  if (isLoading) {
    return (
      <div className="api-loading">
        <div className="spinner"></div>
        <p>Шукаємо цікаві книги для Вас...</p>
      </div>
    );
  }

  // СТАН ПОМИЛКИ
  if (error) {
    return (
      <div className="api-error-container">
        <div className="api-error-card">
          <div className="error-icon">⚠️</div>
          <h3 className="error-title">Не вдалося отримати дані</h3>
          <p className="error-message">{error}</p>
          <p className="error-hint">Перевірте підключення до мережі або спробуйте пізніше.</p>
          <button className="btn-retry" onClick={() => window.location.reload()}>
            <span>🔄</span> Спробувати ще раз
          </button>
        </div>
      </div>
    );
  }

  // СТАН УСПІХУ
  return (
    <section className="api-books-section">
      <h2 className="api-title">Рекомендації від Google Books</h2>
      <div className="api-books-grid">
        {books.map((item) => {
          const info = item.volumeInfo;
          return (
            <div key={item.id} className="api-book-card"> {/* Атрибут key */}
              <img 
                src={info.imageLinks?.thumbnail || 'https://via.placeholder.com/128x192?text=No+Cover'} 
                alt={info.title} 
              />
              <div className="api-book-details">
                <h4>{info.title}</h4>
                <p className="api-book-author">{info.authors?.join(', ') || 'Автор невідомий'}</p>
                <a href={info.infoLink} target="_blank" rel="noreferrer" className="api-link">
                  Детальніше →
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default GoogleBooksApi;