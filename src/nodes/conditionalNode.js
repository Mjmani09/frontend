// conditionalNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const ConditionalNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'equals');
  const [threshold, setThreshold] = useState(data?.threshold || '0');

  const handleConditionChange = (e) => {
    setCondition(e.target.value);
  };

  const handleThresholdChange = (e) => {
    setThreshold(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Conditional"
      inputHandles={[{ id: 'input' }]}
      outputHandles={[
        { id: 'true', style: { top: '30%' } },
        { id: 'false', style: { top: '70%' } }
      ]}
      width={220}
      height={120}
    >
      <label>
        Condition:
        <select value={condition} onChange={handleConditionChange}>
          <option value="equals">Equals</option>
          <option value="greater">Greater Than</option>
          <option value="less">Less Than</option>
          <option value="contains">Contains</option>
        </select>
      </label>
      <label>
        Threshold:
        <input 
          type="text" 
          value={threshold} 
          onChange={handleThresholdChange} 
        />
      </label>
    </BaseNode>
  );
}

