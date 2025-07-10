import React from 'react';

const Button = ({
    children,
    onClick,
    variant = 'primary',
    size = 'md',
    disabled = false,
    type = 'button',
    className = '' // Extra class jog korar jonno
}) => {

    // Shob button-er jonno common style
    const baseStyle = 'font-bold cursor-pointer rounded-lg focus:outline-none focus:shadow-outline transition-transform transform hover:scale-105 duration-300 inline-block';

    // Rong-er jonno alada style
    const variantStyles = {
        primary: 'bg-primary text-background',
        accent: 'bg-accent text-white', // ধরে নিচ্ছি আপনার accent color আছে
        ghost: 'bg-transparent text-primary hover:bg-gray-200 dark:hover:bg-gray-700',
    };

    // Size-er jonno alada style
    const sizeStyles = {
        sm: 'py-2 px-4 text-sm',
        md: 'py-3 px-6 text-base',
        lg: 'py-4 px-8 text-lg',
    };

    // Shob class-ke eksathe kora
    const combinedClasses = [
        baseStyle,
        variantStyles[variant] || variantStyles.primary,
        sizeStyles[size] || sizeStyles.md,
        className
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


// Mock Button component
// const Button = ({ children, onClick, className = "", type = "button" }) => (
//     <button
//         type={type}
//         onClick={onClick}
//         className={`px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl ${className}`}
//     >
//         {children}
//     </button>
// );