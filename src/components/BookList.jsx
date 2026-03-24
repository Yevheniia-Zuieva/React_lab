import React from 'react';
import { BookCard } from './BookCard';

const BookList = ({ items, onStatusChange, onToggleFavorite }) => {
  return (
    <div className="book-grid">
      {items.map((book) => (
        <BookCard 
          key={book.id} 
          book={book}
          onStatusChange={onStatusChange} 
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

export default BookList;