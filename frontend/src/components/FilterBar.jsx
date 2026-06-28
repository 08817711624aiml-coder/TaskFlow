import React from 'react';
import '../styles/filterBar.css';

const FilterBar = ({ statusFilter, onStatusChange, sortBy, onSortChange }) => {
    return (
        <div className="filter-bar">
            <select value={statusFilter} onChange={(e) => onStatusChange(e.target.value)}>
                <option value="All">All Tasks</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
            </select>
            
            <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
                <option value="Newest">Newest First</option>
                <option value="Oldest">Oldest First</option>
                <option value="Priority">Priority</option>
            </select>
        </div>
    );
};

export default FilterBar;
