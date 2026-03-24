import React from 'react';
import { BookCard } from './BookCard';

const BookList = ({ items, onStatusChange, onToggleFavorite, onDelete }) => {
  return (
    <div className="book-grid">
      {items.map((book) => (
        <BookCard 
          key={book.id} 
          book={book}
          onStatusChange={onStatusChange} 
          onToggleFavorite={onToggleFavorite}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default BookList;