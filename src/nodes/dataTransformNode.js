// dataTransformNode.js

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const DataTransformNode = ({ id, data }) => {
  const [transformType, setTransformType] = useState(data?.transformType || 'uppercase');

  const handleTransformChange = (e) => {
    setTransformType(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Transform"
      inputHandles={[{ id: 'input' }]}
      outputHandles={[{ id: 'output' }]}
      width={200}
      height={100}
    >
      <label>
        Transform:
        <select value={transformType} onChange={handleTransformChange}>
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="trim">Trim</option>
          <option value="reverse">Reverse</option>
          <option value="capitalize">Capitalize</option>
        </select>
      </label>
    </BaseNode>
  );
}

