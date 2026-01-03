// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    const nodeCategories = [
        {
            title: 'I/O Nodes',
            nodes: [
                { type: 'customInput', label: 'Input' },
                { type: 'customOutput', label: 'Output' },
            ]
        },
        {
            title: 'Processing',
            nodes: [
                { type: 'llm', label: 'LLM' },
                { type: 'text', label: 'Text' },
                { type: 'transform', label: 'Transform' },
            ]
        },
        {
            title: 'Logic',
            nodes: [
                { type: 'calculator', label: 'Calculator' },
                { type: 'conditional', label: 'Conditional' },
                { type: 'merge', label: 'Merge' },
            ]
        },
        {
            title: 'Display',
            nodes: [
                { type: 'display', label: 'Display' },
            ]
        },
    ];

    return (
        <div style={{
            padding: '20px',
            background: 'var(--bg-primary)',
            borderBottom: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-sm)',
        }}>
            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
            }}>
                <h2 style={{
                    margin: '0 0 16px 0',
                    fontSize: '18px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                }}>
                    Node Palette
                </h2>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px',
                }}>
                    {nodeCategories.map((category, idx) => (
                        <div key={idx}>
                            <h3 style={{
                                margin: '0 0 12px 0',
                                fontSize: '13px',
                                fontWeight: 600,
                                color: 'var(--text-secondary)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px',
                            }}>
                                {category.title}
                            </h3>
                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '10px',
                            }}>
                                {category.nodes.map((node) => (
                                    <DraggableNode
                                        key={node.type}
                                        type={node.type}
                                        label={node.label}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
