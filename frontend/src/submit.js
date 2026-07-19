import React, { useState, useCallback } from 'react';
import { useStore } from './store';
import './submit.css';

const ResultModal = ({ isOpen, data, onClose, error }) => {
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="result-modal-overlay" onClick={onClose} onKeyDown={handleKeyDown}>
      <div className="result-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="result-modal-header">
          <h3 id="modal-title">{error ? 'Error' : 'Pipeline Analysis'}</h3>
          <button className="result-modal-close" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>
        <div className="result-modal-body">
          {error ? (
            <div className="result-error">
              <span className="error-icon" aria-hidden="true">⚠</span>
              <p>{error}</p>
            </div>
          ) : (
            <div className="result-grid">
              <div className="result-item">
                <span className="result-label">Number of Nodes</span>
                <span className="result-value">{data.num_nodes}</span>
              </div>
              <div className="result-item">
                <span className="result-label">Number of Edges</span>
                <span className="result-value">{data.num_edges}</span>
              </div>
              <div className="result-item result-dag">
                <span className="result-label">Is DAG</span>
                <span className={`result-value dag-badge ${data.is_dag ? 'dag-true' : 'dag-false'}`}>
                  {data.is_dag ? '✅ Yes' : '❌ No'}
                </span>
              </div>
            </div>
          )}
        </div>
        <div className="result-modal-footer">
          <button className="result-modal-btn" onClick={onClose} autoFocus>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState([]);

  const validatePipeline = useCallback(() => {
    const errors = [];
    
    // Check for empty node names
    nodes.forEach(node => {
      if (node.type === 'customInput' && (!node.data?.inputName || node.data.inputName.trim() === '')) {
        errors.push(`Input node ${node.id} is missing a name`);
      }
      if (node.type === 'customOutput' && (!node.data?.outputName || node.data.outputName.trim() === '')) {
        errors.push(`Output node ${node.id} is missing a name`);
      }
    });

    // Check for disconnected nodes
    const connectedNodeIds = new Set();
    edges.forEach(edge => {
      connectedNodeIds.add(edge.source);
      connectedNodeIds.add(edge.target);
    });

    nodes.forEach(node => {
      if (nodes.length > 1 && !connectedNodeIds.has(node.id)) {
        errors.push(`Node ${node.id} is not connected to any edge`);
      }
    });

    return errors;
  }, [nodes, edges]);

  const handleSubmit = async () => {
    const validationErrors = validatePipeline();
    if (validationErrors.length > 0) {
      setError(validationErrors.join('. '));
      return;
    }

    const pipeline = { nodes, edges };
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pipeline),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Submit failed:', error);
      setError('Failed to connect to backend. Ensure the server is running on port 8000.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setResult(null);
    setError(null);
    setValidationErrors([]);
  };

  return (
    <div className="submit-wrapper">
      <button
        className="submit-btn"
        onClick={handleSubmit}
        disabled={nodes.length === 0 || loading}
        title={nodes.length === 0 ? 'Add nodes to the canvas first' : ''}
        aria-describedby={nodes.length === 0 ? 'submit-hint' : undefined}
      >
        <span className="submit-btn-icon">{loading ? '⏳' : '▶'}</span>
        <span className="submit-btn-text">{loading ? 'Analyzing...' : 'Submit Pipeline'}</span>
        <span className="submit-btn-count">{nodes.length} nodes · {edges.length} edges</span>
      </button>
      {nodes.length === 0 && !loading && (
        <p id="submit-hint" className="submit-hint">Drag nodes from the toolbar to get started</p>
      )}
      {(error || result) && (
        <ResultModal
          isOpen
          data={result || { num_nodes: nodes.length, num_edges: edges.length, is_dag: false }}
          onClose={handleClose}
          error={error}
        />
      )}
    </div>
  );
};