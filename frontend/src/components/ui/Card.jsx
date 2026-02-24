import React from 'react';

export const Card = ({ children, className = '', hover = false, ...props }) => {
    return (
        <div
            className={`bg-white rounded-2xl border border-slate-200/60 shadow-sm p-6 ${hover ? 'transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-primary-200' : ''} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

