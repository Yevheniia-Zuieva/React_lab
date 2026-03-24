import React, { useState } from 'react';

const AddBookForm = ({ onAdd, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    status: 'want-to-read',
    cover: '',
    year: '',
    rating: '5',
    totalPages: '',
    currentPage: '0',
    description: '',
    note: '',
    isFavorite: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // ВАЛІДАЦІЯ НАЗВИ
    if (!formData.title.trim()) {
      alert("⚠️ Будь ласка, введіть назву книги!");
      return;
    }

    // Перетворюємо рядки в числа для перевірок
    const total = Number(formData.totalPages);
    const current = Number(formData.currentPage);
    const bookYear = Number(formData.year);
    const bookRating = Number(formData.rating);
    const currentYear = new Date().getFullYear();

    // ВАЛІДАЦІЯ ЧИСЛОВИХ ЗНАЧЕНЬ
    if (total < 0 || current < 0) {
      alert("Кількість сторінок не може бути від’ємною!");
      return;
    }

    if (current > total && total > 0) {
      alert(`Помилка: ви вказали, що прочитали ${current} сторінок, хоча в книзі всього ${total}!`);
      return;
    }

    if (formData.year !== '' && (bookYear <= 0 || bookYear > currentYear + 2)) {
      alert(`Рік видання не можу бути від'ємним значенням або знаходитися в майбутньому далі ніж ${currentYear + 2}!`);
      return;
    }

    if (bookRating < 0 || bookRating > 10) {
        alert("Рейтинг має бути від 0 до 10.");
        return;
    }

    // ПЕРЕМИКАННЯ СТАТУСУ
    let finalStatus = formData.status;
    if (total > 0 && current === total) {
      finalStatus = 'read'; // Якщо прочитано все — статус "Прочитано"
    } else if (current > 0 && current < total && finalStatus === 'want-to-read') {
      finalStatus = 'reading'; // Якщо почав читати — статус "Читаю"
    }

    // ГЕНЕРАЦІЯ ОБКЛАДИНКИ
    const finalCover = formData.cover.trim() !== '' 
      ? formData.cover 
      : `https://placehold.co/400x600/e0f7ff/0369a1?text=${encodeURIComponent(formData.title)}`;

    onAdd({
      ...formData,
      status: finalStatus,
      cover: finalCover,
      author: formData.author.trim() || 'Невідомий автор',
      genre: formData.genre.trim() || 'Без жанру',
      year: bookYear || currentYear,
      totalPages: total,
      currentPage: current,
      rating: bookRating,
      statusLabel: finalStatus === 'reading' ? 'Читаю' : 
                   finalStatus === 'read' ? 'Прочитано' : 'Хочу прочитати',
      progress: total > 0 ? Math.round((current / total) * 100) : 0
    });
  };

  return (
    <div className="modal-overlay">
      <form className="add-book-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <h2>✨ Додати нову перлину до власної бібліотеки</h2>
          <p className="form-tip">Тільки назва є обов'язковою, інше — за бажанням!</p>
        </div>

        <div className="form-scroll-area">
          <div className="input-group">
            <label>Назва книги *</label>
            <input 
              type="text" 
              placeholder="Напр: Гаррі Поттер..." 
              value={formData.title} 
              onChange={(e) => setFormData({...formData, title: e.target.value})} 
            />
          </div>

          <div className="input-group">
            <label>Автор</label>
            <input 
              type="text" 
              placeholder="Хто написав?" 
              value={formData.author} 
              onChange={(e) => setFormData({...formData, author: e.target.value})} 
            />
          </div>

          <div className="input-group">
            <label>Жанр</label>
            <input 
              type="text" 
              placeholder="Фентезі, біографія..." 
              value={formData.genre} 
              onChange={(e) => setFormData({...formData, genre: e.target.value})} 
            />
          </div>

          <div className="input-group">
            <label>Посилання на обкладинку (URL)</label>
            <input 
              type="text" 
              placeholder="Вставте URL зображення" 
              value={formData.cover} 
              onChange={(e) => setFormData({...formData, cover: e.target.value})} 
            />
          </div>

          <div className="form-row">
            <div className="input-group">
              <label>Рік видання</label>
              <input 
                type="number" 
                placeholder="2024" 
                value={formData.year} 
                onChange={(e) => setFormData({...formData, year: e.target.value})} 
              />
            </div>
            <div className="input-group">
              <label>Рейтинг (0-10)</label>
              <input 
                type="number" 
                min="0" max="10" 
                value={formData.rating} 
                onChange={(e) => setFormData({...formData, rating: e.target.value})} 
              />
            </div>
          </div>

          <div className="form-row">
            <div className="input-group">
              <label>Всього сторінок</label>
              <input 
                type="number" 
                min="0"
                placeholder="Напр: 450" 
                value={formData.totalPages} 
                onChange={(e) => setFormData({...formData, totalPages: e.target.value})} 
              />
            </div>
            <div className="input-group">
              <label>Вже прочитано</label>
              <input 
                type="number" 
                min="0"
                placeholder="Напр: 100" 
                value={formData.currentPage} 
                onChange={(e) => setFormData({...formData, currentPage: e.target.value})} 
              />
            </div>
          </div>

          <div className="input-group">
            <label>Ваш статус</label>
            <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
              <option value="want-to-read">Хочу прочитати</option>
              <option value="reading">Читаю зараз</option>
              <option value="read">Вже прочитано</option>
            </select>
          </div>

          <div className="input-group">
            <label>Короткий опис</label>
            <textarea 
              placeholder="Про що книга?" 
              value={formData.description} 
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="input-group">
            <label>Особиста нотатка</label>
            <textarea 
              placeholder="Ваші думки" 
              value={formData.note} 
              onChange={(e) => setFormData({...formData, note: e.target.value})}
            />
          </div>

          <label className="checkbox-container">
            <input 
              type="checkbox" 
              checked={formData.isFavorite} 
              onChange={(e) => setFormData({...formData, isFavorite: e.target.checked})} 
            />
            Додати в "Улюблені" ❤️
          </label>
        </div>

        <div className="form-footer">
          <button type="button" className="btn-secondary" onClick={onClose}>Скасувати</button>
          <button type="submit" className="btn-primary">💾 Зберегти у трекер</button>
        </div>
      </form>
    </div>
  );
};

export default AddBookForm;