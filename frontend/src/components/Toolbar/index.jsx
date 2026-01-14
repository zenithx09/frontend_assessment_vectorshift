import { DraggableNode } from './DraggableNode';
import { nodeConfigs, nodeGroups } from '../nodes';
import './Toolbar.css';

export const PipelineToolbar = () => {
    return (
        <div className="pipeline-toolbar">
            <div className="toolbar-header">
                <div className="toolbar-logo">
                    <div className="toolbar-logo-icon">⚡</div>
                    <span className="toolbar-logo-text">VectorShift</span>
                </div>
            </div>

            <div className="toolbar-content">
                {Object.entries(nodeGroups).map(([groupName, nodeTypes]) => (
                    <div key={groupName} className="node-group">
                        <div className="node-group-title">{groupName}</div>
                        <div className="node-group-items">
                            {nodeTypes.map((type) => {
                                const config = nodeConfigs[type];
                                return (
                                    <DraggableNode
                                        key={type}
                                        type={type}
                                        label={config.title}
                                        icon={config.icon}
                                        accentColor={config.accentColor}
                                    />
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
