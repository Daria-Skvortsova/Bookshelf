import type { ButtonHTMLAttributes } from 'react';
import './button.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    size?: 'small' | 'medium' | 'large';
    variant?: 'ordinary' | 'secondary';
}

export default function Button({
    children,
    size = 'medium',
    variant = 'ordinary',
    className = '',
    type = 'button',
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={`button button--${size} button--${variant} ${className}`.trim()}
            {...props}
        >
            {children}
        </button>
    );
}
