import React from 'react';

export const Badge = ({ children, variant = 'default', className = '' }) => {
    const variants = {
        default: 'bg-slate-100 text-slate-700',
        primary: 'bg-primary-50 text-primary-700 ring-1 ring-primary-200',
        success: 'bg-green-50 text-green-700 ring-1 ring-green-200',
        warning: 'bg-yellow-50 text-yellow-700 ring-1 ring-yellow-200',
        danger: 'bg-red-50 text-red-700 ring-1 ring-red-200'
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
};

