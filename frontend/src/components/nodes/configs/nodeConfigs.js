export const nodeConfigs = {


    customInput: {
        type: 'customInput',
        title: 'Input',
        icon: '📥',
        accentColor: '#6366f1',
        defaultWidth: 280,
        description: null,
        fields: [
            {
                name: 'inputName',
                type: 'text',
                label: 'Name',
                defaultValue: '',
                placeholder: 'input_name',
            },
            {
                name: 'inputType',
                type: 'select',
                label: 'Type',
                options: [
                    { value: 'Text', label: 'Text' },
                    { value: 'File', label: 'File' },
                ],
                defaultValue: 'Text',
            },
        ],
        handles: [
            {
                type: 'source',
                position: 'right',
                id: 'value',
            },
        ],
    },

    customOutput: {
        type: 'customOutput',
        title: 'Output',
        icon: '📤',
        accentColor: '#10b981',
        defaultWidth: 280,
        description: null,
        fields: [
            {
                name: 'outputName',
                type: 'text',
                label: 'Name',
                defaultValue: '',
                placeholder: 'output_name',
            },
            {
                name: 'outputType',
                type: 'select',
                label: 'Type',
                options: [
                    { value: 'Text', label: 'Text' },
                    { value: 'Image', label: 'Image' },
                ],
                defaultValue: 'Text',
            },
        ],
        handles: [
            {
                type: 'target',
                position: 'left',
                id: 'value',
            },
        ],
    },

    llm: {
        type: 'llm',
        title: 'LLM',
        icon: '🤖',
        accentColor: '#8b5cf6',
        defaultWidth: 280,
        description: 'Large Language Model processor',
        fields: [],
        handles: [
            {
                type: 'target',
                position: 'left',
                id: 'system',
                label: 'System Prompt',
            },
            {
                type: 'target',
                position: 'left',
                id: 'prompt',
                label: 'User Prompt',
            },
            {
                type: 'source',
                position: 'right',
                id: 'response',
                label: 'Response',
            },
        ],
    },

    text: {
        type: 'text',
        title: 'Text',
        icon: '📝',
        accentColor: '#f59e0b',
        defaultWidth: 280,
        description: null,
        fields: [
            {
                name: 'text',
                type: 'textarea',
                label: 'Content',
                defaultValue: '{{input}}',
                placeholder: 'Enter text with {{variables}}',
                rows: 3,
            },
        ],
        handles: [
            {
                type: 'source',
                position: 'right',
                id: 'output',
            },
        ],
    },


    filter: {
        type: 'filter',
        title: 'Filter',
        icon: '🔍',
        accentColor: '#06b6d4',
        defaultWidth: 300,
        description: 'Filter and transform data',
        fields: [
            {
                name: 'condition',
                type: 'text',
                label: 'Condition',
                defaultValue: '',
                placeholder: 'e.g., length > 10',
            },
            {
                name: 'mode',
                type: 'select',
                label: 'Mode',
                options: [
                    { value: 'include', label: 'Include Matches' },
                    { value: 'exclude', label: 'Exclude Matches' },
                    { value: 'transform', label: 'Transform' },
                ],
                defaultValue: 'include',
            },
        ],
        handles: [
            {
                type: 'target',
                position: 'left',
                id: 'input',
            },
            {
                type: 'source',
                position: 'right',
                id: 'output',
            },
        ],
    },

    api: {
        type: 'api',
        title: 'API Request',
        icon: '🌐',
        accentColor: '#f43f5e',
        defaultWidth: 320,
        description: 'Make HTTP API requests',
        fields: [
            {
                name: 'url',
                type: 'text',
                label: 'URL',
                defaultValue: '',
                placeholder: 'https://api.example.com/endpoint',
            },
            {
                name: 'method',
                type: 'select',
                label: 'Method',
                options: [
                    { value: 'GET', label: 'GET' },
                    { value: 'POST', label: 'POST' },
                    { value: 'PUT', label: 'PUT' },
                    { value: 'DELETE', label: 'DELETE' },
                ],
                defaultValue: 'GET',
            },
            {
                name: 'headers',
                type: 'textarea',
                label: 'Headers (JSON)',
                defaultValue: '{}',
                placeholder: '{"Authorization": "Bearer ..."}',
                rows: 2,
            },
        ],
        handles: [
            {
                type: 'target',
                position: 'left',
                id: 'body',
                label: 'Request Body',
            },
            {
                type: 'target',
                position: 'left',
                id: 'trigger',
                label: 'Trigger',
            },
            {
                type: 'source',
                position: 'right',
                id: 'response',
                label: 'Response',
            },
        ],
    },

    image: {
        type: 'image',
        title: 'Image',
        icon: '🖼️',
        accentColor: '#ec4899',
        defaultWidth: 300,
        description: 'Process and transform images',
        fields: [
            {
                name: 'operation',
                type: 'select',
                label: 'Operation',
                options: [
                    { value: 'resize', label: 'Resize' },
                    { value: 'crop', label: 'Crop' },
                    { value: 'rotate', label: 'Rotate' },
                    { value: 'filter', label: 'Apply Filter' },
                    { value: 'compress', label: 'Compress' },
                ],
                defaultValue: 'resize',
            },
            {
                name: 'quality',
                type: 'slider',
                label: 'Quality',
                defaultValue: 80,
                min: 10,
                max: 100,
                step: 5,
                showValue: true,
            },
        ],
        handles: [
            {
                type: 'target',
                position: 'left',
                id: 'input',
                label: 'Image Input',
            },
            {
                type: 'source',
                position: 'right',
                id: 'output',
                label: 'Processed Image',
            },
        ],
    },

    math: {
        type: 'math',
        title: 'Math',
        icon: '🔢',
        accentColor: '#f97316',
        defaultWidth: 280,
        description: 'Perform mathematical operations',
        fields: [
            {
                name: 'operation',
                type: 'select',
                label: 'Operation',
                options: [
                    { value: 'add', label: 'Add (+)' },
                    { value: 'subtract', label: 'Subtract (−)' },
                    { value: 'multiply', label: 'Multiply (×)' },
                    { value: 'divide', label: 'Divide (÷)' },
                    { value: 'power', label: 'Power (^)' },
                    { value: 'modulo', label: 'Modulo (%)' },
                ],
                defaultValue: 'add',
            },
            {
                name: 'precision',
                type: 'slider',
                label: 'Decimal Places',
                defaultValue: 2,
                min: 0,
                max: 10,
                step: 1,
                showValue: true,
            },
        ],
        handles: [
            {
                type: 'target',
                position: 'left',
                id: 'a',
                label: 'Value A',
            },
            {
                type: 'target',
                position: 'left',
                id: 'b',
                label: 'Value B',
            },
            {
                type: 'source',
                position: 'right',
                id: 'result',
                label: 'Result',
            },
        ],
    },

    splitter: {
        type: 'splitter',
        title: 'Splitter',
        icon: '✂️',
        accentColor: '#84cc16',
        defaultWidth: 300,
        description: 'Split text into multiple chunks',
        fields: [
            {
                name: 'delimiter',
                type: 'select',
                label: 'Split By',
                options: [
                    { value: 'newline', label: 'New Line' },
                    { value: 'sentence', label: 'Sentence' },
                    { value: 'paragraph', label: 'Paragraph' },
                    { value: 'comma', label: 'Comma' },
                    { value: 'custom', label: 'Custom' },
                ],
                defaultValue: 'newline',
            },
            {
                name: 'customDelimiter',
                type: 'text',
                label: 'Custom Delimiter',
                defaultValue: '',
                placeholder: 'Enter delimiter',
            },
            {
                name: 'maxChunks',
                type: 'slider',
                label: 'Max Chunks',
                defaultValue: 10,
                min: 1,
                max: 100,
                step: 1,
                showValue: true,
            },
        ],
        handles: [
            {
                type: 'target',
                position: 'left',
                id: 'input',
                label: 'Text Input',
            },
            {
                type: 'source',
                position: 'right',
                id: 'chunks',
                label: 'Chunks',
            },
        ],
    },
};


export const nodeTypeList = Object.keys(nodeConfigs);


export const nodeGroups = {
    'Data I/O': ['customInput', 'customOutput'],
    'Processing': ['llm', 'text', 'filter'],
    'Integration': ['api', 'image'],
    'Utilities': ['math', 'splitter'],
};
