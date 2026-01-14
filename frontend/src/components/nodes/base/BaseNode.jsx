import React, { useState, useCallback, useMemo } from 'react';
import { Handle, Position } from 'reactflow';
import { NodeField } from './NodeField';
import '../nodes.css';

const positionMap = {
    left: Position.Left,
    right: Position.Right,
    top: Position.Top,
    bottom: Position.Bottom,
};

export const BaseNode = ({ id, data, config }) => {
    const initialValues = useMemo(() => {
        const values = {};
        config.fields?.forEach((field) => {
            const dataKey = field.name;
            values[field.name] = data?.[dataKey] ?? field.defaultValue ?? '';
        });
        return values;
    }, [config.fields, data]);

    const [fieldValues, setFieldValues] = useState(initialValues);

    const handleFieldChange = useCallback((name, value) => {
        setFieldValues((prev) => ({
            ...prev,
            [name]: value,
        }));
    }, []);

    const getHandleStyle = (handle, index, totalOnSide) => {
        if (totalOnSide <= 1) return {};

        const spacing = 100 / (totalOnSide + 1);
        const position = spacing * (index + 1);

        if (handle.position === 'left' || handle.position === 'right') {
            return { top: `${position}%` };
        }
        return { left: `${position}%` };
    };

    const handlesByPosition = useMemo(() => {
        const grouped = {};
        config.handles?.forEach((handle) => {
            if (!grouped[handle.position]) {
                grouped[handle.position] = [];
            }
            grouped[handle.position].push(handle);
        });
        return grouped;
    }, [config.handles]);

    return (
        <div
            className="base-node"
            style={{
                '--accent-color': config.accentColor,
                '--accent-color-light': `${config.accentColor}33`,
                minWidth: config.defaultWidth || 280,
            }}
        >
            {config.handles?.map((handle) => {
                const handlesOnSide = handlesByPosition[handle.position] || [];
                const indexOnSide = handlesOnSide.indexOf(handle);

                return (
                    <Handle
                        key={handle.id}
                        type={handle.type}
                        position={positionMap[handle.position]}
                        id={`${id}-${handle.id}`}
                        className={`node-handle ${handle.type}-handle`}
                        style={getHandleStyle(handle, indexOnSide, handlesOnSide.length)}
                    />
                );
            })}

            <div className="node-header">
                <span className="node-icon">{config.icon}</span>
                <span className="node-title">{config.title}</span>
            </div>

            <div className="node-body">
                {config.description && (
                    <p className="node-description">{config.description}</p>
                )}

                {config.fields?.map((field) => (
                    <NodeField
                        key={field.name}
                        field={field}
                        value={fieldValues[field.name]}
                        onChange={handleFieldChange}
                    />
                ))}
            </div>
        </div>
    );
};

export const createNodeFromConfig = (config) => {
    const NodeComponent = (props) => (
        <BaseNode {...props} config={config} />
    );
    NodeComponent.displayName = `${config.type}Node`;
    return NodeComponent;
};
