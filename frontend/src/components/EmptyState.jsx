import React from 'react';

const EmptyState = ({ onAdd }) => {
    return (
        <div style={{ textAlign: 'center', padding: '80px 20px', backgroundColor: '#ffffff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', border: '1px solid #f1f3f5' }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>📋</div>
            <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#212529', marginBottom: '12px' }}>No tasks found</h2>
            <p style={{ color: '#6c757d', marginBottom: '24px', fontSize: '15px' }}>Get started by creating a new task to organize your work.</p>
            <button 
                onClick={onAdd} 
                style={{ backgroundColor: '#0d6efd', color: '#ffffff', padding: '12px 24px', borderRadius: '6px', fontSize: '15px', fontWeight: '600', transition: 'background-color 0.2s ease' }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#0b5ed7'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0d6efd'}
            >
                Create Task
            </button>
        </div>
    );
};

export default EmptyState;
