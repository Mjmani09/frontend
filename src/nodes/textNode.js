// textNode.js

import { useState, useEffect, useRef, useMemo } from 'react';
import { useReactFlow } from 'reactflow';
import { BaseNode } from './baseNode';

/**
 * Validates if a string is a valid JavaScript identifier
 */
const isValidJSIdentifier = (str) => {
  // JavaScript identifier rules:
  // - Must start with letter, underscore, or dollar sign
  // - Can contain letters, digits, underscores, or dollar signs
  const identifierRegex = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
  return identifierRegex.test(str);
};

/**
 * Extracts unique variable names from text in the format {{ variableName }}
 */
const extractVariables = (text) => {
  // Match {{ variableName }} pattern, allowing whitespace
  const regex = /\{\{\s*([^}]+)\s*\}\}/g;
  const matches = [];
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    const variableName = match[1].trim();
    // Validate it's a valid JavaScript identifier
    if (isValidJSIdentifier(variableName)) {
      matches.push(variableName);
    }
  }
  
  // Return unique variables
  return [...new Set(matches)];
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [nodeDimensions, setNodeDimensions] = useState({ 
    width: data?.width || 200, 
    height: data?.height || 100 
  });
  const textareaRef = useRef(null);
  const { setNodes, getNode } = useReactFlow();

  // Extract variables from text
  const variables = useMemo(() => extractVariables(currText), [currText]);

  // Calculate node dimensions based on textarea content
  useEffect(() => {
    // Use a small timeout to ensure DOM is ready
    const timer = setTimeout(() => {
      if (textareaRef.current) {
        const textarea = textareaRef.current;
        
        // Reset height to get accurate scrollHeight
        textarea.style.height = 'auto';
      
      // Calculate dimensions
      const minWidth = 200;
      const maxWidth = 400;
      const minHeight = 100;
      const lineHeight = 20;
      const padding = 24; // 12px top + 12px bottom
      const titleHeight = 32; // Title section height
      const labelHeight = 20; // Label height
      const gap = 6;
      
      // Calculate width based on content
      // Measure the longest line to determine width
      const lines = textarea.value.split('\n');
      const longestLine = lines.reduce((longest, line) => 
        line.length > longest.length ? line : longest, '');
      
      // Estimate width: ~8px per character (approximate for monospace-like calculation)
      // Add padding for the textarea and node
      const estimatedWidth = longestLine.length * 8 + 40;
      const contentWidth = Math.max(
        minWidth,
        Math.min(maxWidth, estimatedWidth)
      );
      
      // Calculate height based on lines and content
      const numLines = Math.max(1, lines.length);
      const textareaContentHeight = Math.max(60, numLines * lineHeight);
      const calculatedHeight = Math.max(
        minHeight,
        titleHeight + labelHeight + textareaContentHeight + padding + gap
      );
      
      const newDimensions = {
        width: contentWidth,
        height: calculatedHeight
      };
      
      setNodeDimensions(newDimensions);

      // Update the textarea height to match content
      textarea.style.height = `${textareaContentHeight}px`;
      
      // Update node in ReactFlow to reflect new dimensions
      setNodes((nodes) =>
        nodes.map((node) => {
          if (node.id === id) {
            return {
              ...node,
              width: newDimensions.width,
              height: newDimensions.height,
              data: {
                ...node.data,
                text: currText,
                variables,
                width: newDimensions.width,
                height: newDimensions.height,
              },
            };
          }
          return node;
        })
      );
      }
    }, 0);
    
    return () => clearTimeout(timer);
  }, [currText, id, setNodes, variables]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // Create input handles for each variable
  const inputHandles = useMemo(() => {
    if (variables.length === 0) return [];
    
    return variables.map((variable, index) => {
      // Calculate vertical position for handles
      // Distribute handles evenly along the left side
      const totalHeight = nodeDimensions.height;
      const handleSpacing = totalHeight / (variables.length + 1);
      const topPosition = handleSpacing * (index + 1);
      
      return {
        id: variable,
        style: {
          top: `${topPosition}px`,
        }
      };
    });
  }, [variables, nodeDimensions.height]);

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      inputHandles={inputHandles}
      outputHandles={[{ id: 'output' }]}
      width={nodeDimensions.width}
      height={nodeDimensions.height}
    >
      <label>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          style={{
            width: '100%',
            minHeight: '60px',
            padding: '6px 10px',
            fontSize: '13px',
            lineHeight: '1.5',
            color: 'var(--text-primary)',
            background: 'var(--bg-primary)',
            border: '1px solid var(--border-medium)',
            borderRadius: 'var(--radius-sm)',
            resize: 'none',
            overflow: 'hidden',
            fontFamily: 'inherit',
            transition: 'border-color 200ms ease',
            outline: 'none',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--primary)';
            e.target.style.boxShadow = '0 0 0 3px rgb(99 102 241 / 0.1)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'var(--border-medium)';
            e.target.style.boxShadow = 'none';
          }}
          placeholder="Enter text with {{ variables }}"
        />
      </label>
      {variables.length > 0 && (
        <div style={{
          fontSize: '11px',
          color: 'var(--text-tertiary)',
          marginTop: '4px',
          fontStyle: 'italic',
        }}>
          Variables: {variables.join(', ')}
        </div>
      )}
    </BaseNode>
  );
}
