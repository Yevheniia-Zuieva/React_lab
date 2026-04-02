import React from 'react';
import styles from './Textarea.module.css';

const Textarea = ({ label, className = '', ...rest }) => {
  return (
    <div className={className} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
      {label && <label style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>{label}</label>}
      <textarea className={styles.textarea} {...rest} />
    </div>
  );
};

export default Textarea;