import React from 'react';
import { BookCard } from './BookCard';

const BookList = ({ items }) => {
  return (
    <div className="book-grid">
      {items.map((book) => (
        <BookCard 
          key={book.id} 
          book={book} 
        />
      ))}
    </div>
  );
};

export default BookList;