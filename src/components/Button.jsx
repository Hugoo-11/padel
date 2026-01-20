import React from 'react';
import styles from './Button.module.css';

export const Button = ({ children, onClick, variant = 'primary', disabled, className = '', ...props }) => {
    return (
        <button
            className={`${styles.btn} ${styles[variant]} ${className}`}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
};
