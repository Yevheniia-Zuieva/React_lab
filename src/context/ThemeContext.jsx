import React, { createContext, useContext, useState, useEffect } from 'react';

// Створення контексту
const ThemeContext = createContext();

// Провайдер компонента
export const ThemeProvider = ({ children }) => {
  // Завантажуємо тему з localStorage або ставимо 'light' за замовчуванням
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app-theme') || 'light';
  });

  // Зберігаємо вибір користувача та додаємо клас до body для глобальних стилів
  useEffect(() => {
    localStorage.setItem('app-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Кастомний хук для зручного доступу до контексту
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};