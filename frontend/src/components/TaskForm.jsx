import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import '../styles/taskForm.css';

const TaskForm = ({ taskToEdit, onSave, onClose }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Low');
    const [status, setStatus] = useState('Pending');

    useEffect(() => {
        if (taskToEdit) {
            setTitle(taskToEdit.title);
            setDescription(taskToEdit.description || '');
            setPriority(taskToEdit.priority);
            setStatus(taskToEdit.status);
        }
    }, [taskToEdit]);

    const submitForm = (e) => {
        e.preventDefault();
        if (title.trim() === '') {
            toast.error('Title is required');
            return;
        }
        
        const taskData = { title, description, priority, status };
        onSave(taskData);
    };

    return (
        <div className="modal-bg">
            <div className="modal-content">
                <h2>{taskToEdit ? 'Edit Task' : 'Add Task'}</h2>
                
                <form onSubmit={submitForm}>
                    <div className="input-group">
                        <label>Title</label>
                        <input 
                            type="text" 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)} 
                        />
                    </div>
                    
                    <div className="input-group">
                        <label>Description</label>
                        <textarea 
                            value={description} 
                            onChange={(e) => setDescription(e.target.value)} 
                        />
                    </div>

                    <div className="input-group">
                        <label>Priority</label>
                        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>

                    {taskToEdit && (
                        <div className="input-group">
                            <label>Status</label>
                            <select value={status} onChange={(e) => setStatus(e.target.value)}>
                                <option value="Pending">Pending</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>
                    )}

                    <div className="modal-actions">
                        <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
                        <button type="submit" className="save-btn">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TaskForm;
