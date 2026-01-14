// SelectField.js - Reusable dropdown select field component

import React from 'react';

export const SelectField = ({
    name,
    label,
    value,
    onChange,
    options = [],
    disabled = false
}) => {
    return (
        <div className="node-field select-field">
            {label && <label className="field-label">{label}</label>}
            <select
                className="field-select"
                value={value}
                onChange={(e) => onChange(name, e.target.value)}
                disabled={disabled}
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};
