// submit.js

export const SubmitButton = () => {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            background: 'var(--bg-primary)',
            borderTop: '1px solid var(--border-light)',
        }}>
            <button 
                type="submit"
                style={{
                    padding: '12px 32px',
                    fontSize: '15px',
                    fontWeight: 600,
                    color: 'var(--text-light)',
                    background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    transition: 'all 200ms ease',
                    boxShadow: 'var(--shadow-md)',
                    minWidth: '140px',
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
            >
                Run Pipeline
            </button>
        </div>
    );
}
