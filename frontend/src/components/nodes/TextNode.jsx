import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import './nodes.css';

export const TextNode = ({ id, data }) => {
    const [text, setText] = useState(data?.text ?? '{{input}}');
    const textareaRef = useRef(null);
    const [dimensions, setDimensions] = useState({ width: 280, height: 'auto' });

    const variables = useMemo(() => {
        const matches = [];
        let match;
        const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
        while ((match = regex.exec(text)) !== null) {
            const varName = match[1];
            if (!matches.includes(varName)) {
                matches.push(varName);
            }
        }
        return matches;
    }, [text]);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            const scrollHeight = textareaRef.current.scrollHeight;
            textareaRef.current.style.height = `${scrollHeight}px`;

            const lines = text.split('\n');
            const longestLine = lines.reduce((max, line) =>
                line.length > max.length ? line : max, ''
            );
            const calculatedWidth = Math.min(500, Math.max(240, longestLine.length * 8 + 60));

            setDimensions({
                width: calculatedWidth,
                height: scrollHeight + 100
            });
        }
    }, [text]);

    const handleTextChange = useCallback((e) => {
        setText(e.target.value);
    }, []);

    const getHandleStyle = (index, total) => {
        if (total <= 1) return { top: '50%' };
        const spacing = 100 / (total + 1);
        const position = spacing * (index + 1);
        return { top: `${position}%` };
    };

    return (
        <div
            className="base-node text-node"
            style={{
                '--accent-color': '#f59e0b',
                '--accent-color-light': '#f59e0b33',
                minWidth: dimensions.width,
                width: dimensions.width,
            }}
        >
            {variables.map((varName, index) => (
                <Handle
                    key={varName}
                    type="target"
                    position={Position.Left}
                    id={`${id}-${varName}`}
                    className="node-handle target-handle variable-handle"
                    style={getHandleStyle(index, variables.length)}
                    data-label={varName}
                />
            ))}

            <Handle
                type="source"
                position={Position.Right}
                id={`${id}-output`}
                className="node-handle source-handle"
            />

            <div className="node-header">
                <span className="node-icon">📝</span>
                <span className="node-title">Text</span>
                {variables.length > 0 && (
                    <span className="variable-count">{variables.length} var{variables.length !== 1 ? 's' : ''}</span>
                )}
            </div>

            <div className="node-body">
                <div className="node-field textarea-field">
                    <label className="field-label">
                        Content
                        <span className="field-hint">Use {'{{variable}}'} for inputs</span>
                    </label>
                    <textarea
                        ref={textareaRef}
                        className="field-textarea text-node-textarea"
                        value={text}
                        onChange={handleTextChange}
                        placeholder="Enter text with {{variables}}"
                        rows={3}
                    />
                </div>

                {variables.length > 0 && (
                    <div className="variable-list">
                        {variables.map((varName) => (
                            <span key={varName} className="variable-badge">
                                {varName}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
