import React from 'react';
import { Link } from 'react-router-dom';
import { Card, Button } from '../components/ui'; 

const NotFound = () => {
  return (
    <main className="main-content container not-found-page" style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '60vh' 
    }}>
      <Card style={{ maxWidth: '500px', textAlign: 'center' }}>
        <Card.Body>
          <div className="error-icon" style={{ fontSize: '80px', marginBottom: 'var(--space-4)' }}>
            🔍
          </div>
          
          <h2 style={{ 
            color: 'var(--color-primary)', 
            fontSize: 'var(--font-size-lg)', 
            marginBottom: 'var(--space-2)' 
          }}>
            404 — Сторінку не знайдено
          </h2>
          
          <p style={{ 
            color: 'var(--color-text-muted)', 
            lineHeight: '1.5', 
            marginBottom: 'var(--space-6)' 
          }}>
            Схоже, ви зайшли в розділ бібліотеки, якого ще не існує, 
            або посилання застаріло.
          </p>
        </Card.Body>

        <Card.Footer style={{ justifyContent: 'center' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <Button variant="primary">
              Повернутися на головну
            </Button>
          </Link>
        </Card.Footer>
      </Card>
    </main>
  );
};

export default NotFound;