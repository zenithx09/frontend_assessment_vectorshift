import React from 'react';
import { TextField, SelectField, TextAreaField, SliderField } from './fields';

const fieldComponents = {
    text: TextField,
    select: SelectField,
    textarea: TextAreaField,
    slider: SliderField,
};

export const NodeField = ({ field, value, onChange }) => {
    const FieldComponent = fieldComponents[field.type];

    if (!FieldComponent) {
        console.warn(`Unknown field type: ${field.type}`);
        return null;
    }

    return (
        <FieldComponent
            name={field.name}
            label={field.label}
            value={value}
            onChange={onChange}
            placeholder={field.placeholder}
            options={field.options}
            min={field.min}
            max={field.max}
            step={field.step}
            rows={field.rows}
            showValue={field.showValue}
            disabled={field.disabled}
        />
    );
};
