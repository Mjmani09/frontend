// baseNode.js
// Base abstraction for all node types

import { Handle, Position } from 'reactflow';

/**
 * BaseNode - A reusable node component that provides common structure and styling
 * 
 * @param {string} id - The unique identifier for the node
 * @param {object} data - Node data containing configuration
 * @param {string} title - The title/header text for the node
 * @param {ReactNode} children - Custom content to render inside the node
 * @param {Array} inputHandles - Array of input handle configurations
 *   Each handle: { id: string, position?: Position, style?: object, label?: string }
 * @param {Array} outputHandles - Array of output handle configurations
 *   Each handle: { id: string, position?: Position, style?: object, label?: string }
 * @param {object} style - Custom style overrides for the container
 * @param {number} width - Container width (default: 200)
 * @param {number} height - Container height (default: 80)
 */
export const BaseNode = ({ 
  id, 
  data, 
  title, 
  children, 
  inputHandles = [], 
  outputHandles = [], 
  style = {},
  width = 200,
  height = 80
}) => {
  const defaultStyle = {
    width,
    height,
    border: '1px solid var(--border-light)',
    borderRadius: '12px',
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--bg-primary)',
    boxShadow: 'var(--shadow-md)',
    transition: 'all 200ms ease',
    position: 'relative',
    overflow: 'hidden',
    ...style
  };

  // Node type color mapping for header accent
  const nodeTypeColors = {
    'Input': 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    'Output': 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
    'LLM': 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    'Text': 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
    'Calculator': 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    'Conditional': 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
    'Transform': 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    'Merge': 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
    'Display': 'linear-gradient(135deg, #64748b 0%, #475569 100%)',
  };

  const headerGradient = nodeTypeColors[title] || 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)';

  return (
    <div 
      style={defaultStyle}
      className="node-container"
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-xl)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Header Accent Bar */}
      {title && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: headerGradient,
        }} />
      )}

      {/* Input Handles */}
      {inputHandles.map((handle, index) => (
        <Handle
          key={`input-${handle.id || index}`}
          type="target"
          position={handle.position || Position.Left}
          id={`${id}-${handle.id}`}
          style={{
            background: 'var(--primary)',
            border: '2px solid var(--bg-primary)',
            width: '12px',
            height: '12px',
            ...handle.style
          }}
        />
      ))}

      {/* Title Section */}
      {title && (
        <div style={{
          fontWeight: 600,
          fontSize: '14px',
          color: 'var(--text-primary)',
          marginBottom: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}>
          <span>{title}</span>
        </div>
      )}

      {/* Custom Content */}
      {children && (
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          fontSize: '12px',
        }}>
          {children}
        </div>
      )}

      {/* Output Handles */}
      {outputHandles.map((handle, index) => (
        <Handle
          key={`output-${handle.id || index}`}
          type="source"
          position={handle.position || Position.Right}
          id={`${id}-${handle.id}`}
          style={{
            background: 'var(--primary)',
            border: '2px solid var(--bg-primary)',
            width: '12px',
            height: '12px',
            ...handle.style
          }}
        />
      ))}
    </div>
  );
};

