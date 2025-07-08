import React from 'react';

const Button = ({
    children,
    onClick,
    variant = 'primary',
    size = 'md',
    disabled = false,
    type = 'button',
    className = 'py-2 px-6 text-background rounded cursor-pointer border-0' // <-- Notun prop jog kora hoyeche
}) => {

    const baseClasses = 'btn';
    const variantClasses = {
        primary: 'btn-primary',
        accent: 'btn-accent',
        ghost: 'btn-ghost',
    };
    const sizeClasses = {
        sm: 'btn-sm',
        md: 'btn-md',
        lg: 'btn-lg',
    };

    // Shob class-ke eksathe kora hoyeche ebong notun className-ke jog kora hoyeche
    const combinedClasses = [
        baseClasses,
        variantClasses[variant] || variantClasses.primary,
        sizeClasses[size] || sizeClasses.md,
        className // <-- Extra class-gulo ekhane jog hobe
    ].join(' ');


    return (
        <button
            type={type}
            className={combinedClasses}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
};

export default Button;