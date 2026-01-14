// SliderField.js - Reusable numeric slider field component

import React from 'react';

export const SliderField = ({
    name,
    label,
    value,
    onChange,
    min = 0,
    max = 100,
    step = 1,
    showValue = true,
    disabled = false
}) => {
    return (
        <div className="node-field slider-field">
            {label && (
                <label className="field-label">
                    {label}
                    {showValue && <span className="slider-value">{value}</span>}
                </label>
            )}
            <input
                type="range"
                className="field-slider"
                value={value}
                onChange={(e) => onChange(name, parseFloat(e.target.value))}
                min={min}
                max={max}
                step={step}
                disabled={disabled}
            />
        </div>
    );
};
