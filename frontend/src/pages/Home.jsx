import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { getTasks, createTask, updateTask, deleteTask } from '../services/api';
import '../styles/home.css';

const Home = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState(null);
    
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [sortBy, setSortBy] = useState('Newest');

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        try {
            setLoading(true);
            const data = await getTasks();
            setTasks(data);
            setLoading(false);
        } catch (error) {
            toast.error('Could not load tasks');
            setLoading(false);
        }
    };

    const handleSaveTask = async (taskData) => {
        try {
            if (taskToEdit) {
                const updated = await updateTask(taskToEdit._id, taskData);
                const updatedTasks = tasks.map(t => t._id === updated._id ? updated : t);
                setTasks(updatedTasks);
                toast.success('Task updated');
            } else {
                const newTask = await createTask(taskData);
                setTasks([...tasks, newTask]);
                toast.success('Task added');
            }
            setShowForm(false);
            setTaskToEdit(null);
        } catch (error) {
            toast.error('Error saving task');
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteTask(id);
            const remainingTasks = tasks.filter(t => t._id !== id);
            setTasks(remainingTasks);
            toast.success('Task deleted');
        } catch (error) {
            toast.error('Error deleting task');
        }
    };

    const handleToggleComplete = async (task) => {
        try {
            const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
            const updatedData = { ...task, status: newStatus };
            const updated = await updateTask(task._id, updatedData);
            const updatedTasks = tasks.map(t => t._id === updated._id ? updated : t);
            setTasks(updatedTasks);
            toast.success(`Marked as ${newStatus}`);
        } catch (error) {
            toast.error('Error updating status');
        }
    };

    const handleEditClick = (task) => {
        setTaskToEdit(task);
        setShowForm(true);
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setTaskToEdit(null);
    };

    let filteredTasks = tasks.filter(task => {
        if (statusFilter !== 'All' && task.status !== statusFilter) {
            return false;
        }
        if (searchTerm && !task.title.toLowerCase().includes(searchTerm.toLowerCase())) {
            return false;
        }
        return true;
    });

    if (sortBy === 'Newest') {
        filteredTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'Oldest') {
        filteredTasks.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sortBy === 'Priority') {
        const pLevel = { High: 3, Medium: 2, Low: 1 };
        filteredTasks.sort((a, b) => pLevel[b.priority] - pLevel[a.priority]);
    }

    return (
        <div className="home-page">
            <Navbar />
            
            <div className="container">
                <div className="top-controls">
                    <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
                    <div className="filters-and-add">
                        <FilterBar 
                            statusFilter={statusFilter} 
                            onStatusChange={setStatusFilter}
                            sortBy={sortBy}
                            onSortChange={setSortBy}
                        />
                        <button className="add-btn" onClick={() => setShowForm(true)}>
                            Add Task
                        </button>
                    </div>
                </div>

                {loading ? (
                    <Loader />
                ) : tasks.length === 0 ? (
                    <EmptyState onAdd={() => setShowForm(true)} />
                ) : filteredTasks.length === 0 ? (
                    <div style={{textAlign: 'center', marginTop: '50px'}}>No tasks match your search or filter.</div>
                ) : (
                    <div className="task-list">
                        {filteredTasks.map(task => (
                            <TaskCard 
                                key={task._id} 
                                task={task} 
                                onEdit={() => handleEditClick(task)}
                                onDelete={() => handleDelete(task._id)}
                                onToggle={() => handleToggleComplete(task)}
                            />
                        ))}
                    </div>
                )}
            </div>

            {showForm && (
                <TaskForm 
                    taskToEdit={taskToEdit}
                    onSave={handleSaveTask}
                    onClose={handleCloseForm}
                />
            )}
        </div>
    );
};

export default Home;
