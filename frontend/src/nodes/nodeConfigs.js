import { Position } from 'reactflow';

export const createNodeConfig = (type) => {
  const configs = {
    customInput: () => ({
      type: 'customInput',
      displayName: 'InputNode',
      label: 'Input',
      description: 'Pipeline input source',
      style: { minWidth: 220 },
      handles: [
        { id: 'output', type: 'source', position: Position.Right, label: 'Value' },
      ],
      fields: [
        {
          name: 'inputName',
          label: 'Name',
          type: 'text',
          placeholder: 'input_1',
          defaultValue: '',
        },
        {
          name: 'inputType',
          label: 'Type',
          type: 'select',
          options: [
            { value: 'Text', label: 'Text' },
            { value: 'File', label: 'File' },
          ],
          defaultValue: 'Text',
        },
      ],
    }),

    llm: () => ({
      type: 'llm',
      displayName: 'LLMNode',
      label: 'LLM',
      description: 'Large Language Model processor',
      style: { minWidth: 240 },
      handles: [
        { id: 'system', type: 'target', position: Position.Left, label: 'System', style: { top: '25%' } },
        { id: 'prompt', type: 'target', position: Position.Left, label: 'Prompt', style: { top: '75%' } },
        { id: 'response', type: 'source', position: Position.Right, label: 'Response' },
      ],
      fields: [],
    }),

    customOutput: () => ({
      type: 'customOutput',
      displayName: 'OutputNode',
      label: 'Output',
      description: 'Pipeline output destination',
      style: { minWidth: 220 },
      handles: [
        { id: 'value', type: 'target', position: Position.Left, label: 'Value' },
      ],
      fields: [
        {
          name: 'outputName',
          label: 'Name',
          type: 'text',
          placeholder: 'output_1',
          defaultValue: '',
        },
        {
          name: 'outputType',
          label: 'Type',
          type: 'select',
          options: [
            { value: 'Text', label: 'Text' },
            { value: 'Image', label: 'Image' },
          ],
          defaultValue: 'Text',
        },
      ],
    }),

    text: () => ({
      type: 'text',
      displayName: 'TextNode',
      label: 'Text',
      description: 'Text template with variable interpolation',
      style: { minWidth: 240 },
      handles: [
        { id: 'output', type: 'source', position: Position.Right, label: 'Output' },
      ],
      fields: [
        {
          name: 'text',
          label: 'Text',
          type: 'textarea',
          placeholder: '{{input}}',
          defaultValue: '{{input}}',
        },
      ],
    }),

    condition: () => ({
      type: 'condition',
      displayName: 'ConditionNode',
      label: 'Condition',
      description: 'Branch pipeline based on condition',
      style: { minWidth: 220 },
      handles: [
        { id: 'input', type: 'target', position: Position.Left, label: 'Input' },
        { id: 'true', type: 'source', position: Position.Right, label: 'True' },
        { id: 'false', type: 'source', position: Position.Right, label: 'False', style: { top: '75%' } },
      ],
      fields: [
        {
          name: 'condition',
          label: 'Condition (JS expression)',
          type: 'textarea',
          placeholder: 'input.value > 10',
          defaultValue: '',
        },
      ],
    }),

    transform: () => ({
      type: 'transform',
      displayName: 'TransformNode',
      label: 'Transform',
      description: 'Transform data with map/filter/reduce',
      style: { minWidth: 220 },
      handles: [
        { id: 'input', type: 'target', position: Position.Left, label: 'Input' },
        { id: 'output', type: 'source', position: Position.Right, label: 'Output' },
      ],
      fields: [
        {
          name: 'operation',
          label: 'Operation',
          type: 'select',
          options: [
            { value: 'map', label: 'Map' },
            { value: 'filter', label: 'Filter' },
            { value: 'reduce', label: 'Reduce' },
          ],
          defaultValue: 'map',
        },
        {
          name: 'expression',
          label: 'Transform Expression',
          type: 'textarea',
          placeholder: 'item => item * 2',
          defaultValue: '',
        },
      ],
    }),

    api: () => ({
      type: 'api',
      displayName: 'APINode',
      label: 'API',
      description: 'Make HTTP requests',
      style: { minWidth: 260 },
      handles: [
        { id: 'trigger', type: 'target', position: Position.Left },
        { id: 'response', type: 'source', position: Position.Right, style: { top: '25%' } },
        { id: 'error', type: 'source', position: Position.Right, style: { top: '75%' } },
      ],
      fields: [
        {
          name: 'method',
          label: 'Method',
          type: 'select',
          defaultValue: 'GET',
          options: [
            { value: 'GET', label: 'GET' },
            { value: 'POST', label: 'POST' },
            { value: 'PUT', label: 'PUT' },
            { value: 'DELETE', label: 'DELETE' },
          ],
        },
        {
          name: 'url',
          label: 'URL',
          type: 'text',
          defaultValue: '',
          placeholder: 'https://api.example.com/endpoint',
        },
        {
          name: 'headers',
          label: 'Headers (JSON)',
          type: 'textarea',
          defaultValue: '{}',
          placeholder: '{"Content-Type": "application/json"}',
        },
      ],
    }),

    merge: () => ({
      type: 'merge',
      displayName: 'MergeNode',
      label: 'Merge',
      description: 'Combine multiple inputs into one',
      style: { minWidth: 220 },
      handles: [
        { id: 'input1', type: 'target', position: Position.Left, style: { top: '20%' } },
        { id: 'input2', type: 'target', position: Position.Left, style: { top: '50%' } },
        { id: 'input3', type: 'target', position: Position.Left, style: { top: '80%' } },
        { id: 'output', type: 'source', position: Position.Right },
      ],
      fields: [
        {
          name: 'mode',
          label: 'Merge Mode',
          type: 'select',
          defaultValue: 'concat',
          options: [
            { value: 'concat', label: 'Concatenate' },
            { value: 'merge', label: 'Merge Objects' },
            { value: 'zip', label: 'Zip Arrays' },
          ],
        },
      ],
    }),

    delay: () => ({
      type: 'delay',
      displayName: 'DelayNode',
      label: 'Delay',
      description: 'Add a delay to the pipeline',
      style: { minWidth: 200 },
      handles: [
        { id: 'input', type: 'target', position: Position.Left },
        { id: 'output', type: 'source', position: Position.Right },
      ],
      fields: [
        {
          name: 'duration',
          label: 'Duration',
          type: 'text',
          defaultValue: '1000',
          placeholder: '1000',
        },
        {
          name: 'unit',
          label: 'Unit',
          type: 'select',
          defaultValue: 'ms',
          options: [
            { value: 'ms', label: 'Milliseconds' },
            { value: 's', label: 'Seconds' },
            { value: 'm', label: 'Minutes' },
          ],
        },
      ],
    }),
  };

  const factory = configs[type];
  if (!factory) {
    throw new Error(`Unknown node type: ${type}`);
  }
  return factory();
};

export const ALL_NODE_TYPES = [
  'customInput',
  'llm',
  'customOutput',
  'text',
  'condition',
  'transform',
  'api',
  'merge',
  'delay',
];

export const TOOLBAR_NODES = [
  { type: 'customInput', label: 'Input' },
  { type: 'llm', label: 'LLM' },
  { type: 'customOutput', label: 'Output' },
  { type: 'text', label: 'Text' },
  { type: 'condition', label: 'Condition' },
  { type: 'transform', label: 'Transform' },
  { type: 'api', label: 'API' },
  { type: 'merge', label: 'Merge' },
  { type: 'delay', label: 'Delay' },
];