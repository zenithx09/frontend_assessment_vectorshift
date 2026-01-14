// TextField.js - Reusable text input field component

import React from 'react';

export const TextField = ({
    name,
    label,
    value,
    onChange,
    placeholder = '',
    disabled = false
}) => {
    return (
        <div className="node-field text-field">
            {label && <label className="field-label">{label}</label>}
            <input
                type="text"
                className="field-input"
                value={value}
                onChange={(e) => onChange(name, e.target.value)}
                placeholder={placeholder}
                disabled={disabled}
            />
        </div>
    );
};
