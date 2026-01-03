// llmNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM"
      inputHandles={[
        { id: 'system', style: { top: `${100/3}%` } },
        { id: 'prompt', style: { top: `${200/3}%` } }
      ]}
      outputHandles={[{ id: 'response' }]}
    >
      <span>This is a LLM.</span>
    </BaseNode>
  );
}
