// TextAreaField.js - Reusable multi-line textarea field component

import React from 'react';

export const TextAreaField = ({
    name,
    label,
    value,
    onChange,
    placeholder = '',
    rows = 3,
    disabled = false
}) => {
    return (
        <div className="node-field textarea-field">
            {label && <label className="field-label">{label}</label>}
            <textarea
                className="field-textarea"
                value={value}
                onChange={(e) => onChange(name, e.target.value)}
                placeholder={placeholder}
                rows={rows}
                disabled={disabled}
            />
        </div>
    );
};
