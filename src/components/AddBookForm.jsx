import React, { useState } from 'react';
import { Input, Button, Textarea } from './ui'; 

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
      finalStatus = 'read'; 
    } else if (current > 0 && current < total && finalStatus === 'want-to-read') {
      finalStatus = 'reading'; 
    }

    // ГЕНЕРАЦІЯ ОБКЛАДИНКИ
    const finalCover = formData.cover.trim() !== '' 
      ? formData.cover 
      : `https://placehold.co/400x600/e0f7ff/0369a1?text=${encodeURIComponent(formData.title)}`;

    onAdd({
      ...formData,
      status: finalStatus,
      cover: finalCover,
      isCustom: true, // Прапорець для книги користувача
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
          <h2 style={{ color: 'var(--color-primary)' }}>✨ Додати нову перлину до власної бібліотеки</h2>
          <p className="form-tip">Тільки назва є обов'язковою, інше — за бажанням!</p>
        </div>

        <div className="form-scroll-area">
          {/* Використовуємо UI-компонент Input для текстових полів */}
          <Input 
            label="Назва книги *"
            placeholder="Напр: Гаррі Поттер..." 
            value={formData.title} 
            onChange={(e) => setFormData({...formData, title: e.target.value})} 
          />

          <Input 
            label="Автор"
            placeholder="Хто написав?" 
            value={formData.author} 
            onChange={(e) => setFormData({...formData, author: e.target.value})} 
          />

          <Input 
            label="Жанр"
            placeholder="Фентезі, біографія..." 
            value={formData.genre} 
            onChange={(e) => setFormData({...formData, genre: e.target.value})} 
          />

          <Input 
            label="Посилання на обкладинку (URL)"
            placeholder="Вставте URL зображення" 
            value={formData.cover} 
            onChange={(e) => setFormData({...formData, cover: e.target.value})} 
          />

          {/* Рядки з двома полями використовують токени відступів */}
          <div className="form-row" style={{ display: 'flex', gap: 'var(--space-4)' }}>
            <Input 
              label="Рік видання"
              type="number" 
              placeholder="2024" 
              value={formData.year} 
              onChange={(e) => setFormData({...formData, year: e.target.value})} 
            />
            <Input 
              label="Рейтинг (0-10)"
              type="number" 
              min="0" max="10" 
              value={formData.rating} 
              onChange={(e) => setFormData({...formData, rating: e.target.value})} 
            />
          </div>

          <div className="form-row" style={{ display: 'flex', gap: 'var(--space-4)' }}>
            <Input 
              label="Всього сторінок"
              type="number" 
              placeholder="450" 
              value={formData.totalPages} 
              onChange={(e) => setFormData({...formData, totalPages: e.target.value})} 
            />
            <Input 
              label="Вже прочитано"
              type="number" 
              value={formData.currentPage} 
              onChange={(e) => setFormData({...formData, currentPage: e.target.value})} 
            />
          </div>

          <div className="input-group">
            <label style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', fontWeight: 'var(--font-weight-medium)' }}>
              Ваш статус
            </label>
            <select 
              value={formData.status} 
              onChange={(e) => setFormData({...formData, status: e.target.value})}
              style={{
                padding: 'var(--space-2) var(--space-3)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-bg)',
                color: 'var(--color-text)',
                width: '100%',
                fontFamily: 'inherit'
              }}
            >
              <option value="want-to-read">Хочу прочитати</option>
              <option value="reading">Читаю зараз</option>
              <option value="read">Вже прочитано</option>
            </select>
          </div>

          {/* Використовуємо новий UI-компонент Textarea для великих полів */}
          <Textarea 
            label="Короткий опис"
            placeholder="Про що книга?" 
            value={formData.description} 
            onChange={(e) => setFormData({...formData, description: e.target.value})}
          />

          <Textarea 
            label="Особиста нотатка"
            placeholder="Ваші думки" 
            value={formData.note} 
            onChange={(e) => setFormData({...formData, note: e.target.value})}
          />

          <label className="checkbox-container" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={formData.isFavorite} 
              onChange={(e) => setFormData({...formData, isFavorite: e.target.checked})} 
            />
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text)' }}>
              Додати в "Улюблені" ❤️
            </span>
          </label>
        </div>

        <div className="form-footer" style={{ display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-6)' }}>
          {/* Використання UI-компонентів Button з різними варіантами */}
          <Button type="button" variant="secondary" onClick={onClose} style={{ flex: 1 }}>
            Скасувати
          </Button>
          <Button type="submit" variant="primary" style={{ flex: 2 }}>
            💾 Зберегти у трекер
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddBookForm;