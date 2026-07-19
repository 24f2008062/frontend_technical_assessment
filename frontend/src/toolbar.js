import { useMemo } from 'react';
import { DraggableNode } from './draggableNode';
import './toolbar.css';

const CATEGORIES = [
  { label: 'Inputs', nodes: [{ type: 'customInput', label: 'Input' }] },
  { label: 'Processing', nodes: [
    { type: 'llm', label: 'LLM' },
    { type: 'text', label: 'Text' },
    { type: 'condition', label: 'Condition' },
    { type: 'transform', label: 'Transform' },
  ]},
  { label: 'Integrations', nodes: [
    { type: 'api', label: 'API' },
  ]},
  { label: 'Flow', nodes: [
    { type: 'merge', label: 'Merge' },
    { type: 'delay', label: 'Delay' },
  ]},
  { label: 'Outputs', nodes: [
    { type: 'customOutput', label: 'Output' },
  ]},
];

export const PipelineToolbar = () => {
  const categories = useMemo(() => CATEGORIES, []);

  return (
    <div className="toolbar" role="toolbar" aria-label="Pipeline node palette">
      {categories.map((category, i) => (
        <div key={category.label} className="toolbar-category">
          <h3 className="toolbar-category-label" id={`toolbar-category-${i}`}>
            {category.label}
          </h3>
          <div className="toolbar-nodes" role="list" aria-labelledby={`toolbar-category-${i}`}>
            {category.nodes.map((node, j) => (
              <DraggableNode key={`${category.label}-${j}`} type={node.type} label={node.label} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};