import React from 'react';
import { Header } from './components/Header';
import Main from './components/Main'; 
import { Footer } from './components/Footer';
import { booksData } from './data/booksData';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header/>
      <Main books={booksData} />
      <Footer />
    </div>
  );
}

export default App;