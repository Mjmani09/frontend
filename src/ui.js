// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { CalculatorNode } from './nodes/calculatorNode';
import { ConditionalNode } from './nodes/conditionalNode';
import { DataTransformNode } from './nodes/dataTransformNode';
import { MergeNode } from './nodes/mergeNode';
import { DisplayNode } from './nodes/displayNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  calculator: CalculatorNode,
  conditional: ConditionalNode,
  transform: DataTransformNode,
  merge: MergeNode,
  display: DisplayNode,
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

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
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
        },
        [reactFlowInstance]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <>
        <div 
            ref={reactFlowWrapper} 
            style={{
                width: '100%', 
                height: 'calc(100vh - 400px)',
                minHeight: '500px',
                background: 'var(--bg-secondary)',
            }}
        >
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
                connectionLineType='smoothstep'
                defaultEdgeOptions={{
                    style: { strokeWidth: 2 },
                    animated: true,
                    type: 'smoothstep',
                }}
            >
                <Background 
                    color="var(--border-light)" 
                    gap={gridSize}
                    size={1}
                />
                <Controls 
                    style={{
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-light)',
                        boxShadow: 'var(--shadow-lg)',
                    }}
                />
                <MiniMap 
                    style={{
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-light)',
                        boxShadow: 'var(--shadow-lg)',
                    }}
                    nodeColor={(node) => {
                        const colors = {
                            'customInput': '#10b981',
                            'llm': '#8b5cf6',
                            'customOutput': '#3b82f6',
                            'text': '#6366f1',
                            'calculator': '#f59e0b',
                            'conditional': '#ec4899',
                            'transform': '#06b6d4',
                            'merge': '#14b8a6',
                            'display': '#64748b',
                        };
                        return colors[node.type] || '#6366f1';
                    }}
                />
            </ReactFlow>
        </div>
        </>
    )
}
