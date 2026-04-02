import React from 'react';
import styles from './Card.module.css';

const Card = ({ children, hoverable, className = '' }) => {
  const cardClass = `${styles.card} ${hoverable ? styles.hoverable : ''} ${className}`;
  return <div className={cardClass}>{children}</div>;
};

Card.Header = ({ children }) => (
  <div className={styles.header}>
    <div className={styles.title}>{children}</div>
  </div>
);

Card.Body = ({ children }) => <div className={styles.body}>{children}</div>;

Card.Footer = ({ children }) => <div className={styles.footer}>{children}</div>;

export default Card;