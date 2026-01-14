import { createNodeFromConfig } from './base';
import { nodeConfigs, nodeGroups, nodeTypeList } from './configs/nodeConfigs';
import { TextNode } from './TextNode';

export const nodeTypes = {};
Object.entries(nodeConfigs).forEach(([type, config]) => {
    if (type !== 'text') {
        nodeTypes[type] = createNodeFromConfig(config);
    }
});

nodeTypes.text = TextNode;

export { nodeConfigs, nodeGroups, nodeTypeList };

export const InputNode = nodeTypes.customInput;
export const OutputNode = nodeTypes.customOutput;
export const LLMNode = nodeTypes.llm;
export { TextNode };
export const FilterNode = nodeTypes.filter;
export const APINode = nodeTypes.api;
export const ImageNode = nodeTypes.image;
export const MathNode = nodeTypes.math;
export const SplitterNode = nodeTypes.splitter;
