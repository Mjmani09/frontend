// mergeNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const MergeNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Merge"
      inputHandles={[
        { id: 'input1', style: { top: '25%' } },
        { id: 'input2', style: { top: '50%' } },
        { id: 'input3', style: { top: '75%' } }
      ]}
      outputHandles={[{ id: 'merged' }]}
      width={200}
      height={120}
    >
      <span>Merges multiple inputs into one output</span>
    </BaseNode>
  );
}

