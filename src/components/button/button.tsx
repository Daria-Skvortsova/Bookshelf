import type { ButtonHTMLAttributes } from 'react';
import './button.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    size?: 'small' | 'medium' | 'large';
}

export default function Button({
    children,
    size = 'medium',
    className = '',
    type = 'button',
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={`button button--${size} ${className}`.trim()}
            {...props}
        >
            {children}
        </button>
    );
}
