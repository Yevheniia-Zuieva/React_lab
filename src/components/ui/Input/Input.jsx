import React from 'react';
import styles from './Input.module.css';

const Input = ({ label, className = '', ...rest }) => {
  return (
    <div className={`${styles.wrapper} ${className}`}>
      {label && <label className={styles.label}>{label}</label>}
      <input className={styles.input} {...rest} />
    </div>
  );
};

export default Input;