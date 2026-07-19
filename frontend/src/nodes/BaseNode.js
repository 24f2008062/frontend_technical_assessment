import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

export const BaseNode = ({ id, data, config }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

const {
    label = 'Node',
    description = '',
    style,
    handleStyle,
    labelStyle,
    fieldStyle,
    fields = [],
    handles = [],
    renderContent,
    className = '',
  } = config;

  const [localData, setLocalData] = useState(() => {
    const initial = {};
    fields.forEach(field => {
      const key = field.name || field.key;
      if (key) initial[key] = data[key] ?? field.defaultValue ?? '';
    });
    return initial;
  });

  const prevDataRef = useRef(data);

  useEffect(() => {
    fields.forEach(field => {
      const key = field.name || field.key;
      if (key && data[key] !== undefined && data[key] !== prevDataRef.current[key]) {
        setLocalData(prev => ({ ...prev, [key]: data[key] }));
      }
    });
    prevDataRef.current = data;
  }, [data, fields]);

  const handleFieldChange = useCallback((fieldName, value) => {
    setLocalData(prev => ({ ...prev, [fieldName]: value }));
    updateNodeField(id, fieldName, value);
  }, [id, updateNodeField]);

  const nodeStyle = useMemo(() => ({ ...style }), [style]);
  const handleStyleMerged = useMemo(() => ({ ...handleStyle }), [handleStyle]);

  const sourceHandles = useMemo(() => handles.filter(h => h.type === 'source'), [handles]);
  const targetHandles = useMemo(() => handles.filter(h => h.type === 'target'), [handles]);

  const renderHandle = (handle) => {
    const handleId = handle.id || handle.position;
    const position = handle.position || Position.Right;
    const isSource = handle.type === 'source';

    const style = {
      ...handleStyleMerged,
      ...handle.style,
      position: 'absolute',
      [handle.position === Position.Left ? 'left' : 'right']: `calc(var(--handle-size) * -0.5)`,
      top: handle.style?.top || '50%',
      transform: 'translateY(-50%)',
    };

    return (
      <Handle
        key={handleId}
        id={`${id}-${handleId}`}
        type={isSource ? 'source' : 'target'}
        position={position}
        style={style}
        isConnectable={handle.isConnectable !== false}
      />
    );
  };

  const renderField = (field) => {
    const fieldName = field.name || field.key;
    if (!fieldName) return null;

    const value = localData[fieldName] ?? field.defaultValue ?? '';
    const handleChange = (e) => handleFieldChange(fieldName, e.target.value);
    const fieldId = `${id}-${fieldName}`;

    const baseInputStyle = {
      width: '100%',
      fontSize: 'var(--text-sm)',
      fontFamily: 'var(--font-sans)',
      color: 'var(--input-text)',
      backgroundColor: 'var(--input-bg)',
      border: '1px solid var(--input-border)',
      borderRadius: 'var(--input-radius)',
      padding: 'var(--input-padding)',
      outline: 'none',
      transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
      boxSizing: 'border-box',
    };

    const baseSelectStyle = { ...baseInputStyle, cursor: 'pointer' };
    const baseTextareaStyle = { ...baseInputStyle, minHeight: 'var(--space-10)', resize: 'vertical' };

    const labelStyle = {
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--font-medium)',
      color: 'var(--field-label-color)',
      marginBottom: 'var(--field-label-margin-bottom)',
    };

    const fieldWrapperStyle = {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--field-gap)',
      marginBottom: 'var(--field-margin-bottom)',
      ...fieldStyle,
    };

    switch (field.type) {
      case 'select':
        return (
          <div key={fieldName} style={fieldWrapperStyle}>
            <label htmlFor={fieldId} style={labelStyle}>{field.label}</label>
            <select
              id={fieldId}
              value={value}
              onChange={handleChange}
              style={baseSelectStyle}
              className="node-field"
              aria-required={field.required}
            >
              {field.options?.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label || opt.value}
                </option>
              ))}
            </select>
          </div>
        );
      case 'textarea':
        return (
          <div key={fieldName} style={fieldWrapperStyle}>
            <label htmlFor={fieldId} style={labelStyle}>{field.label}</label>
            <textarea
              id={fieldId}
              value={value}
              onChange={handleChange}
              placeholder={field.placeholder}
              style={baseTextareaStyle}
              className="node-field"
              aria-required={field.required}
            />
          </div>
        );
      case 'text':
      default:
        return (
          <div key={fieldName} style={fieldWrapperStyle}>
            <label htmlFor={fieldId} style={labelStyle}>{field.label}</label>
            <input
              id={fieldId}
              type="text"
              value={value}
              onChange={handleChange}
              placeholder={field.placeholder}
              style={baseInputStyle}
              className="node-field"
              aria-required={field.required}
            />
          </div>
        );
    }
  };

  const baseNodeStyle = {
    minWidth: 'var(--node-min-width)',
    minHeight: 'var(--node-min-height)',
    padding: 'var(--node-padding)',
    borderRadius: 'var(--node-radius)',
    backgroundColor: 'var(--color-bg-secondary)',
    border: '1px solid var(--color-border-default)',
    color: 'var(--color-text-primary)',
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-base)',
    lineHeight: 'var(--line-height-base)',
    boxShadow: 'var(--node-shadow)',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    ...nodeStyle,
  };

  const labelStyleMerged = {
    fontSize: 'var(--text-lg)',
    fontWeight: 'var(--font-semibold)',
    color: 'var(--label-color)',
    marginBottom: 'var(--label-margin-bottom)',
    ...labelStyle,
  };

  const descriptionStyle = {
    fontSize: 'var(--text-sm)',
    color: 'var(--description-color)',
  };

  const contentWrapperStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    zIndex: 1,
    position: 'relative',
  };

  const headerStyle = {
    marginBottom: fields.length > 0 ? 'var(--space-2)' : 0,
  };

  return (
    <div
      className={`base-node ${className}`.trim()}
      style={baseNodeStyle}
    >
      {targetHandles.map(renderHandle)}

      <div style={contentWrapperStyle}>
        {(label || description) && (
          <div style={headerStyle}>
            {label && <div style={labelStyleMerged}>{label}</div>}
            {description && <div style={descriptionStyle}>{description}</div>}
          </div>
        )}

        {renderContent ? renderContent({ data: localData, handleChange: handleFieldChange, id }) : (
          fields.map(renderField)
        )}
      </div>

      {sourceHandles.map(renderHandle)}
    </div>
  );
};

export const createNodeComponent = (config) => {
  const NodeComponent = ({ id, data }) => <BaseNode id={id} data={data} config={config} />;
  NodeComponent.displayName = config.displayName || 'Node';
  return NodeComponent;
};