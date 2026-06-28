import React from 'react';
import '../styles/taskCard.css';

const TaskCard = ({ task, onEdit, onDelete, onToggle }) => {
    return (
        <div className="card">
            <div className="card-header">
                <h3 style={{ textDecoration: task.status === 'Completed' ? 'line-through' : 'none', color: task.status === 'Completed' ? '#888' : '#333' }}>
                    {task.title}
                </h3>
            </div>
            
            <p className="card-desc">{task.description}</p>
            
            <div className="card-badges">
                <span className={`badge prio-${task.priority.toLowerCase()}`}>{task.priority}</span>
                <span className={`badge stat-${task.status.toLowerCase()}`}>{task.status}</span>
            </div>
            
            <div className="card-actions">
                <button className="action-btn toggle-btn" onClick={onToggle}>
                    {task.status === 'Completed' ? 'Mark Pending' : 'Mark Done'}
                </button>
                <button className="action-btn edit-btn" onClick={onEdit}>
                    Edit
                </button>
                <button className="action-btn delete-btn" onClick={onDelete}>
                    Delete
                </button>
            </div>
        </div>
    );
};

export default TaskCard;
