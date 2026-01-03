// calculatorNode.js

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const CalculatorNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'add');
  const [value, setValue] = useState(data?.value || '0');

  const handleOperationChange = (e) => {
    setOperation(e.target.value);
  };

  const handleValueChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Calculator"
      inputHandles={[{ id: 'input' }]}
      outputHandles={[{ id: 'result' }]}
      width={220}
      height={120}
    >
      <label>
        Operation:
        <select value={operation} onChange={handleOperationChange}>
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="multiply">Multiply</option>
          <option value="divide">Divide</option>
        </select>
      </label>
      <label>
        Value:
        <input 
          type="number" 
          value={value} 
          onChange={handleValueChange} 
        />
      </label>
    </BaseNode>
  );
}

