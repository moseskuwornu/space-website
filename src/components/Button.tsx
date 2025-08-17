import React from 'react';

interface ButtonProps {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary' | 'danger';
}

const Button: React.FC<ButtonProps> = ({ label, onClick, variant = 'primary' }) => {
    const baseStyle = 'px-4 py-2 rounded focus:outline-none';
    const variantStyle = {
        primary: 'bg-blue-500 text-white hover:bg-blue-600',
        secondary: 'bg-gray-300 text-black hover:bg-gray-400',
        danger: 'bg-red-500 text-white hover:bg-red-600',
    };

    return (
        <button className={`${baseStyle} ${variantStyle[variant]}`} onClick={onClick}>
            {label}
        </button>
    );
};

export default Button;