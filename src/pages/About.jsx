import React from 'react';
import { Link } from 'react-router-dom';
import { Card, Button } from '../components/ui';

const About = () => {
  return (
    <main className="main-content container">
      <section className="about-welcome">
        <h1 className="hero-title">Про BookTracker</h1>
        <p className="hero-subtitle">Ваш персональний цифровий бібліотекар</p>
      </section>

      {/* Додаємо спеціальний клас для картки */}
      <Card className="about-card-custom">
        <Card.Body>
          <p className="about-intro">
            <strong>BookTracker</strong> був створений для пристрасних читачів, які хочуть тримати свою колекцію під контролем. 
            Ми віримо, що кожна прочитана сторінка наближає вас до нових знань.
          </p>
          
          <div className="feature-list">
            <div className="feature-item">
              <h4 className="feature-title">Прогрес</h4>
              <p className="feature-text">Точне відстеження кожної прочитаної сторінки у відсотках.</p>
            </div>

            <div className="feature-item">
              <h4 className="feature-title">Організація</h4>
              <p className="feature-text">Зручне групування за статусами читання та жанрами.</p>
            </div>

            <div className="feature-item">
              <h4 className="feature-title">Нотатки</h4>
              <p className="feature-text">Зберігайте власні думки та цитати для кожної книги.</p>
            </div>

            <div className="feature-item">
              <h4 className="feature-title">Локальність</h4>
              <p className="feature-text">Ваші дані зберігаються у браузері та завжди під рукою.</p>
            </div>
          </div>
        </Card.Body>

        <Card.Footer className="about-footer">
          <Link to="/" className="no-underline">
            <Button variant="primary" size="lg">
              Почати роботу →
            </Button>
          </Link>
        </Card.Footer>
      </Card>
    </main>
  );
};

export default About;