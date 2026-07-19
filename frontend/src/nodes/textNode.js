import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import { extractVariables } from '../utils/variableParser';

const MIN_WIDTH = 200;
const MIN_HEIGHT = 80;
const MAX_WIDTH = 600;
const MAX_HEIGHT = 400;
const PADDING = 16;
const LINE_HEIGHT = 20;
const HANDLE_SIZE = 12;

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const textareaRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: MIN_WIDTH, height: MIN_HEIGHT });
  const [variables, setVariables] = useState([]);

  const text = data?.text || '';

  const handleTextChange = useCallback((e) => {
    const value = e.target.value;
    updateNodeField(id, 'text', value);
  }, [id, updateNodeField]);

  useEffect(() => {
    const detected = extractVariables(text);
    setVariables(detected);
  }, [text]);

  const calculateDimensions = () => {
    if (!textareaRef.current) return;

    const lines = text.split('\n');
    const maxLineLength = Math.max(...lines.map(line => line.length), 0);

    const charWidth = 7.5;
    const contentWidth = Math.max(maxLineLength * charWidth, 120);
    const contentHeight = Math.max(lines.length * LINE_HEIGHT, 40);

    const handleCount = variables.length;
    const handleAreaHeight = handleCount * (HANDLE_SIZE + 4);
    const extraHeight = handleCount > 0 ? Math.max(handleAreaHeight - 40, 0) : 0;

    const newWidth = Math.min(Math.max(contentWidth + PADDING * 2, MIN_WIDTH), MAX_WIDTH);
    const newHeight = Math.min(Math.max(contentHeight + PADDING * 2 + extraHeight, MIN_HEIGHT), MAX_HEIGHT);

    setDimensions({ width: newWidth, height: newHeight });
  };

  useEffect(() => {
    calculateDimensions();
  }, [text, variables]);

  const baseTextareaStyle = useMemo(() => ({
    width: '100%',
    height: '100%',
    minHeight: '100%',
    fontSize: '13px',
    fontFamily: 'inherit',
    lineHeight: `${LINE_HEIGHT}px`,
    color: 'var(--input-text)',
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: '0',
    padding: PADDING,
    outline: 'none',
    resize: 'none',
    boxSizing: 'border-box',
    overflow: 'hidden',
  }), []);

  const wrapperStyle = useMemo(() => ({
    width: dimensions.width,
    height: dimensions.height,
    minWidth: MIN_WIDTH,
    minHeight: MIN_HEIGHT,
    maxWidth: MAX_WIDTH,
    maxHeight: MAX_HEIGHT,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--color-bg-secondary)',
    border: '1px solid var(--color-border-default)',
    borderRadius: 'var(--node-radius)',
    boxShadow: 'var(--node-shadow)',
    position: 'relative',
    overflow: 'hidden',
  }), [dimensions]);

  return (
    <div style={wrapperStyle} className="base-node" data-testid={`text-node-${id}`}>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-input`}
        style={{
          left: -6,
          top: variables.length === 0 ? '50%' : '15%',
          transform: 'translateY(-50%)',
          width: HANDLE_SIZE,
          height: HANDLE_SIZE,
          background: 'var(--color-handle-target)',
          border: '2px solid var(--color-bg-tertiary)',
          borderRadius: '50%',
          zIndex: 10,
        }}
      />
      {variables.map((variable, index) => (
        <Handle
          key={`${id}-var-${variable}`}
          type="target"
          position={Position.Left}
          id={`${id}-var-${variable}`}
          style={{
            left: -6,
            top: variables.length === 1
              ? '50%'
              : `${Math.max(20, (index + 1) / (variables.length + 1) * 100)}%`,
            transform: 'translateY(-50%)',
            width: HANDLE_SIZE,
            height: HANDLE_SIZE,
            background: 'var(--color-handle-target)',
            border: '2px solid var(--color-bg-tertiary)',
            borderRadius: '50%',
            zIndex: 10,
          }}
        />
      ))}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          right: -6,
          top: variables.length === 0 ? '50%' : '85%',
          transform: 'translateY(-50%)',
          width: HANDLE_SIZE,
          height: HANDLE_SIZE,
          background: 'var(--color-handle-source)',
          border: '2px solid var(--color-bg-tertiary)',
          borderRadius: '50%',
          zIndex: 10,
        }}
      />
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleTextChange}
          placeholder="Enter text..."
          style={baseTextareaStyle}
          className="node-field"
          spellCheck={false}
          aria-label="Text template with variable placeholders"
          id={`text-node-${id}-textarea`}
        />
      </div>
    </div>
  );
};