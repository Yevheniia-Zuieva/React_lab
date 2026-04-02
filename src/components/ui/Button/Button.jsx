import React from 'react';
import styles from './Button.module.css';

const Button = ({ variant = 'primary', size = 'md', children, className = '', ...rest }) => {
  const buttonClass = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`;
  return (
    <button className={buttonClass} {...rest}>
      {children}
    </button>
  );
};

export default Button;