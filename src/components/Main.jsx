import React from 'react';
import BookList from './BookList';
import GoogleBooksApi from './GoogleBooksApi';
import { Button } from './ui';

const Main = ({ books, libraryGroups, groupedBooks, currentFilter, currentSort, 
  onFilterChange, onSortChange, onToggleRating, counts, onStatusChange, onToggleFavorite, onDeleteBook }) => {
  
  // Функція для перекладу заголовків статусів
  const getStatusTitle = (key) => {
    if (key === 'reading') return "Читаю";
    if (key === 'read') return "Прочитано";
    if (key === 'want-to-read') return "Хочу прочитати";
    return "";
  };
  
    return (
    <main className="main-content container">
      {/* Привітальна секція */}
      <section className="welcome-section">
            <div className="title-group">
              <h1 className="hero-title">
                {currentSort === 'library' ? "Моя бібліотека" : "Мої книги"}
              </h1>
              <p className="hero-subtitle">
                {currentSort === 'library' ? "Ваша структурована колекція" : "Ваша колекція та прогрес читання"}
              </p>
            </div>
      </section>

      {/* Панель фільтрів */}
      {currentSort !== 'library' && (
        <div className="filter-panel">
          <div className="filter-group">
            <Button 
              variant={currentFilter === 'all' ? 'primary' : 'secondary'} 
              size="sm" 
              onClick={() => onFilterChange('all')}
            >
              Всі книги <span className="count">{counts.all}</span>
            </Button>
            <Button 
              variant={currentFilter === 'reading' ? 'primary' : 'secondary'} 
              size="sm" 
              onClick={() => onFilterChange('reading')}
            >
              Читаю <span className="count">{counts.reading}</span>
            </Button>
            <Button 
              variant={currentFilter === 'read' ? 'primary' : 'secondary'} 
              size="sm" 
              onClick={() => onFilterChange('read')}
            >
              Прочитано <span className="count">{counts.read}</span>
            </Button>
            <Button 
              variant={currentFilter === 'want-to-read' ? 'primary' : 'secondary'} 
              size="sm" 
              onClick={() => onFilterChange('want-to-read')}
            >
              Хочу прочитати <span className="count">{counts.want}</span>
            </Button>
            <Button 
              variant={currentFilter === 'favorite' ? 'primary' : 'secondary'} 
              size="sm" 
              onClick={() => onFilterChange('favorite')}
            >
              Улюблені <span className="count">{counts.fav}</span>
            </Button>
          </div>

          <div className="sort-group">
            <Button 
              variant={currentSort === 'genre' ? 'primary' : 'secondary'} 
              size="sm" 
              onClick={() => onSortChange('genre')}
            >
              За жанром
            </Button>
            <Button 
              variant={currentSort?.includes('rating') ? 'primary' : 'secondary'} 
              size="sm" 
              onClick={onToggleRating}
            >
              За рейтингом {currentSort === 'rating-asc' ? '↑' : '↓'}
            </Button>
          </div>
        </div>
      )}

      <section className="display-area">
        {/* РЕЖИМ БІБЛІОТЕКИ */}
        {currentSort === 'library' && libraryGroups ? (
          ['reading', 'read', 'want-to-read'].map(statusKey => (
            <div key={statusKey} className="status-section" style={{marginBottom: '40px'}}>
              <h2 className="genre-title">
                {getStatusTitle(statusKey)} ({libraryGroups[statusKey]?.length || 0})
              </h2>
              <BookList 
                items={libraryGroups[statusKey] || []} 
                onStatusChange={onStatusChange} 
                onToggleFavorite={onToggleFavorite} 
                onDelete={onDeleteBook}
              />
            </div>
          ))
        ) : (
          /* ЗВИЧАЙНИЙ РЕЖИМ (Жанри або Сітка) */
          groupedBooks ? (
            Object.keys(groupedBooks).map(genre => (
              <div key={genre} className="genre-block">
                <h2 className="genre-title">{genre} ({groupedBooks[genre].length})</h2>
                <BookList items={groupedBooks[genre]} onStatusChange={onStatusChange} onToggleFavorite={onToggleFavorite} />
              </div>
            ))
          ) : (
            <BookList items={books} onStatusChange={onStatusChange} onToggleFavorite={onToggleFavorite} onDelete={onDeleteBook}/>
          )
        )}
      </section>

      {currentSort !== 'library' && (
        <>
          <hr className="section-divider" style={{ margin: '60px 0', opacity: '0.2' }} />
          <section className="external-api-section">
            <GoogleBooksApi />
          </section>
        </>
      )}
    </main>
  );
};

export default Main;