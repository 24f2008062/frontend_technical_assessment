import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { ConditionNode } from './nodes/conditionNode';
import { TransformNode } from './nodes/transformNode';
import { APINode } from './nodes/apiNode';
import { MergeNode } from './nodes/mergeNode';
import { DelayNode } from './nodes/delayNode';

import 'reactflow/dist/style.css';
import './ui.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  condition: ConditionNode,
  transform: TransformNode,
  api: APINode,
  merge: MergeNode,
  delay: DelayNode,
};

const getInitNodeData = (nodeID, type) => {
  return { id: nodeID, nodeType: type };
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect
  } = useStore(selector, shallow);

  const onDrop = useCallback((event) => {
    event.preventDefault();

    const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
    if (event?.dataTransfer?.getData('application/reactflow')) {
      const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
      const type = appData?.nodeType;

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const nodeID = getNodeID(type);
      const newNode = {
        id: nodeID,
        type,
        position,
        data: getInitNodeData(nodeID, type),
      };

      addNode(newNode);
    }
  }, [reactFlowInstance, getNodeID, addNode]);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const fitView = useCallback(() => {
    if (reactFlowInstance && nodes.length > 0) {
      reactFlowInstance.fitView({ padding: 0.1, duration: 300 });
    }
  }, [reactFlowInstance, nodes.length]);

  useEffect(() => {
    fitView();
  }, [fitView]);

  return (
    <div className="ui-canvas" ref={reactFlowWrapper} role="application" aria-label="Pipeline canvas. Use arrow keys to pan, scroll to zoom.">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        connectionLineType="smoothstep"
        nodesDraggable={true}
        nodesConnectable={true}
        elementsSelectable={true}
        connectionMode="loose"
      >
        <Background
          color="var(--color-border-subtle)"
          gap={gridSize}
          style={{ opacity: 0.5 }}
        />
        <Controls />
        <MiniMap
          nodeColor={({ type }) => {
            if (type === 'customInput') return 'var(--color-brand-primary)';
            if (type === 'customOutput') return 'var(--color-brand-danger)';
            if (type === 'llm') return 'var(--color-brand-secondary)';
            return 'var(--color-brand-success)';
          }}
        />
      </ReactFlow>

      {nodes.length === 0 && (
        <div className="ui-empty-state" aria-live="polite">
          <div className="ui-empty-icon">⬚</div>
          <p className="ui-empty-title">Empty Pipeline</p>
          <p className="ui-empty-text">Drag nodes from the toolbar to start building</p>
        </div>
      )}
    </div>
  )
}