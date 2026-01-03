// displayNode.js

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const DisplayNode = ({ id, data }) => {
  const [format, setFormat] = useState(data?.format || 'plain');
  const [showPreview, setShowPreview] = useState(data?.showPreview || false);

  const handleFormatChange = (e) => {
    setFormat(e.target.value);
  };

  const handlePreviewToggle = (e) => {
    setShowPreview(e.target.checked);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Display"
      inputHandles={[{ id: 'input' }]}
      width={220}
      height={120}
      style={{ backgroundColor: 'var(--bg-tertiary)' }}
    >
      <label>
        Format:
        <select value={format} onChange={handleFormatChange}>
          <option value="plain">Plain Text</option>
          <option value="json">JSON</option>
          <option value="markdown">Markdown</option>
          <option value="html">HTML</option>
        </select>
      </label>
      <label style={{ flexDirection: 'row', alignItems: 'center', gap: '6px' }}>
        <input 
          type="checkbox" 
          checked={showPreview} 
          onChange={handlePreviewToggle} 
        />
        <span>Show Preview</span>
      </label>
    </BaseNode>
  );
}

