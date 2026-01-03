// draggableNode.js

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.target.style.opacity = '0.7';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    const onDragEnd = (event) => {
      event.target.style.cursor = 'grab';
      event.target.style.opacity = '1';
    };

    // Node type color mapping
    const nodeTypeColors = {
      'customInput': 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      'llm': 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      'customOutput': 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
      'text': 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
      'calculator': 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      'conditional': 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
      'transform': 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
      'merge': 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
      'display': 'linear-gradient(135deg, #64748b 0%, #475569 100%)',
    };

    const gradient = nodeTypeColors[type] || 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)';
  
    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={onDragEnd}
        style={{ 
          cursor: 'grab', 
          minWidth: '100px', 
          height: '50px',
          display: 'flex', 
          alignItems: 'center', 
          borderRadius: '10px',
          background: gradient,
          justifyContent: 'center', 
          flexDirection: 'column',
          boxShadow: 'var(--shadow-md)',
          transition: 'all 200ms ease',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        }}
        draggable
      >
          <span style={{ 
            color: '#fff', 
            fontSize: '13px',
            fontWeight: 600,
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
          }}>
            {label}
          </span>
      </div>
    );
  };
  