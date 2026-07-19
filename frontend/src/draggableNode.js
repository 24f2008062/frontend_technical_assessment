import { memo } from 'react';
import './draggableNode.css';

const DraggableNode = memo(({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={`draggable-node draggable-node--${type}`}
      onDragStart={(event) => onDragStart(event, type)}
      onDragOver={(e) => e.preventDefault()}
      draggable
      role="listitem"
      aria-label={`Add ${label} node to pipeline`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          // Could trigger a "add node" action here for keyboard users
        }
      }}
    >
      <span className="draggable-node-label">{label}</span>
    </div>
  );
});

DraggableNode.displayName = 'DraggableNode';

export { DraggableNode };