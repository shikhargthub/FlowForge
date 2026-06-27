// ui.js — ReactFlow 11.8.3 compatible canvas

import { useRef, useCallback } from 'react';
import ReactFlow, {
  Controls,
  Background,
  MiniMap,
  useReactFlow,
  ReactFlowProvider,
} from 'reactflow';
import { useStore } from './store';

import { InputNode }     from './nodes/inputNode';
import { OutputNode }    from './nodes/outputNode';
import { LLMNode }       from './nodes/llmNode';
import { TextNode }      from './nodes/textNode';
import { FilterNode }    from './nodes/filterNode';
import { TransformNode } from './nodes/transformNode';
import { ApiCallNode }   from './nodes/apiCallNode';
import { MergeNode }     from './nodes/mergeNode';
import { ConditionNode } from './nodes/conditionNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };

// MUST be defined outside component — prevents ReactFlow warning on every render
const nodeTypes = {
  customInput:  InputNode,
  customOutput: OutputNode,
  llm:          LLMNode,
  text:         TextNode,
  filter:       FilterNode,
  transform:    TransformNode,
  apiCall:      ApiCallNode,
  merge:        MergeNode,
  condition:    ConditionNode,
};

const nodeColors = {
  customInput: '#1a3a5c', customOutput: '#1a3a30',
  llm: '#3a2060', text: '#3a2a10', filter: '#1e3040',
  transform: '#1e2f40', apiCall: '#2a1e3a',
  merge: '#1a3038', condition: '#3a2010',
};

// Inner component — must be inside <ReactFlowProvider> to call useReactFlow()
const Flow = () => {
  const reactFlowWrapper = useRef(null);
  const { project } = useReactFlow(); // project() is the correct API in RF v11

  const nodes         = useStore((s) => s.nodes);
  const edges         = useStore((s) => s.edges);
  const getNodeID     = useStore((s) => s.getNodeID);
  const addNode       = useStore((s) => s.addNode);
  const onNodesChange = useStore((s) => s.onNodesChange);
  const onEdgesChange = useStore((s) => s.onEdgesChange);
  const onConnect     = useStore((s) => s.onConnect);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback((event) => {
    event.preventDefault();

    const raw = event.dataTransfer.getData('application/reactflow');
    if (!raw) return;

    let nodeType;
    try { nodeType = JSON.parse(raw).nodeType; } catch { return; }
    if (!nodeType) return;

    // project() needs coords relative to the ReactFlow wrapper div
    const bounds = reactFlowWrapper.current.getBoundingClientRect();
    const position = project({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    });

    const nodeID = getNodeID(nodeType);
    addNode({ id: nodeID, type: nodeType, position, data: { id: nodeID, nodeType } });
  }, [project, getNodeID, addNode]);

  return (
    <div
      ref={reactFlowWrapper}
      style={{ width: '100%', height: '100%', background: '#0e1320' }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        connectionLineType="smoothstep"
        fitView
      >
        <Background color="#1e2535" gap={gridSize} size={1.5} />
        <Controls />
        <MiniMap
          nodeColor={(node) => nodeColors[node.type] || '#1e2535'}
          maskColor="rgba(14,19,32,0.85)"
        />
      </ReactFlow>
    </div>
  );
};

// The outer div needs flex:1 so it fills the space between toolbar and submit button.
// ReactFlowProvider itself renders no DOM — the height must come from its parent.
export const PipelineUI = () => (
  <div style={{ flex: 1, overflow: 'hidden' }}>
    <ReactFlowProvider>
      <Flow />
    </ReactFlowProvider>
  </div>
);
