// ============================================
// To-Do List Application - JavaScript
// Features: DOM Manipulation, Local Storage, Event Handling
// ============================================

// State Management
let tasks = [];
let currentFilter = 'all';

// DOM Elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const tasksList = document.getElementById('tasksList');
const emptyState = document.getElementById('emptyState');
const taskCount = document.getElementById('taskCount');
const filterButtons = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const clearAllBtn = document.getElementById('clearAllBtn');

// Initialize App
function init() {
    loadTasksFromStorage();
    renderTasks();
    setupEventListeners();
}

// Load tasks from local storage
function loadTasksFromStorage() {
    const storedTasks = localStorage.getItem('todoTasks');
    if (storedTasks) {
        try {
            tasks = JSON.parse(storedTasks);
        } catch (error) {
            console.error('Error parsing tasks from storage:', error);
            tasks = [];
        }
    }
}

// Save tasks to local storage
function saveTasksToStorage() {
    try {
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving tasks to storage:', error);
    }
}

// Create task object
function createTask(text) {
    return {
        id: Date.now().toString(),
        text: text.trim(),
        completed: false,
        createdAt: new Date().toISOString()
    };
}

// Add new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        showNotification('Please enter a task!', 'warning');
        taskInput.focus();
        return;
    }
    
    const newTask = createTask(taskText);
    tasks.unshift(newTask); // Add to beginning
    saveTasksToStorage();
    renderTasks();
    taskInput.value = '';
    taskInput.focus();
    showNotification('Task added successfully!', 'success');
}

// Delete task
function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);
    saveTasksToStorage();
    renderTasks();
    showNotification('Task deleted!', 'info');
}

// Toggle task completion
function toggleTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasksToStorage();
        renderTasks();
    }
}

// Edit task
function editTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    
    showPrompt('Edit Task', task.text).then(newText => {
        if (newText !== null && newText.trim() !== '') {
            task.text = newText.trim();
            saveTasksToStorage();
            renderTasks();
            showNotification('Task updated!', 'success');
        }
    });
}

// Filter tasks
function filterTasks(filter) {
    currentFilter = filter;
    
    // Update active filter button
    filterButtons.forEach(btn => {
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    renderTasks();
}

// Get filtered tasks
function getFilteredTasks() {
    switch (currentFilter) {
        case 'active':
            return tasks.filter(task => !task.completed);
        case 'completed':
            return tasks.filter(task => task.completed);
        default:
            return tasks;
    }
}

// Render tasks
function renderTasks() {
    const filteredTasks = getFilteredTasks();
    
    // Clear current list
    tasksList.innerHTML = '';
    
    // Show/hide empty state
    if (filteredTasks.length === 0) {
        emptyState.classList.add('show');
    } else {
        emptyState.classList.remove('show');
    }
    
    // Render each task
    filteredTasks.forEach(task => {
        const taskElement = createTaskElement(task);
        tasksList.appendChild(taskElement);
    });
    
    // Update task count
    updateTaskCount();
}

// Create task element
function createTaskElement(task) {
    const taskItem = document.createElement('div');
    taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
    taskItem.dataset.taskId = task.id;
    
    taskItem.innerHTML = `
        <input 
            type="checkbox" 
            class="task-checkbox" 
            ${task.completed ? 'checked' : ''}
            aria-label="Mark task as ${task.completed ? 'incomplete' : 'complete'}"
        >
        <span class="task-text">${escapeHtml(task.text)}</span>
        <div class="task-actions">
            <button class="task-btn edit-btn" aria-label="Edit task">✏️</button>
            <button class="task-btn delete-btn" aria-label="Delete task">🗑️</button>
        </div>
    `;
    
    // Add event listeners
    const checkbox = taskItem.querySelector('.task-checkbox');
    const editBtn = taskItem.querySelector('.edit-btn');
    const deleteBtn = taskItem.querySelector('.delete-btn');
    
    checkbox.addEventListener('change', () => toggleTask(task.id));
    editBtn.addEventListener('click', () => editTask(task.id));
    deleteBtn.addEventListener('click', () => {
        showConfirm('Delete Task', 'Are you sure you want to delete this task?').then(confirmed => {
            if (confirmed) {
                deleteTask(task.id);
            }
        });
    });
    
    return taskItem;
}

// Update task count
function updateTaskCount() {
    const totalTasks = tasks.length;
    const activeTasks = tasks.filter(t => !t.completed).length;
    const completedTasks = tasks.filter(t => t.completed).length;
    
    let countText = '';
    switch (currentFilter) {
        case 'active':
            countText = `${activeTasks} active task${activeTasks !== 1 ? 's' : ''}`;
            break;
        case 'completed':
            countText = `${completedTasks} completed task${completedTasks !== 1 ? 's' : ''}`;
            break;
        default:
            countText = `${totalTasks} total task${totalTasks !== 1 ? 's' : ''} (${activeTasks} active, ${completedTasks} completed)`;
    }
    
    taskCount.textContent = countText;
}

// Clear completed tasks
function clearCompleted() {
    const completedCount = tasks.filter(t => t.completed).length;
    
    if (completedCount === 0) {
        showNotification('No completed tasks to clear!', 'info');
        return;
    }
    
    showConfirm('Clear Completed Tasks', `Are you sure you want to delete ${completedCount} completed task(s)?`).then(confirmed => {
        if (confirmed) {
            tasks = tasks.filter(task => !task.completed);
            saveTasksToStorage();
            renderTasks();
            showNotification('Completed tasks cleared!', 'success');
        }
    });
}

// Clear all tasks
function clearAll() {
    if (tasks.length === 0) {
        showNotification('No tasks to clear!', 'info');
        return;
    }
    
    showConfirm('Clear All Tasks', 'Are you sure you want to delete ALL tasks? This cannot be undone!', true).then(confirmed => {
        if (confirmed) {
            tasks = [];
            saveTasksToStorage();
            renderTasks();
            showNotification('All tasks cleared!', 'success');
        }
    });
}

// Show notification (simple alert for now, can be enhanced)
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--dark-gray-2);
        border: 1px solid var(--border-color);
        border-radius: 10px;
        padding: 1rem 1.5rem;
        color: var(--very-light-gray);
        font-family: var(--font-space-grotesk);
        font-weight: 500;
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// Custom Dialog Functions
// ============================================

// Show confirmation dialog
function showConfirm(title, message, isDanger = false) {
    return new Promise((resolve) => {
        const overlay = document.getElementById('dialogOverlay');
        const dialog = document.getElementById('confirmDialog');
        const titleEl = dialog.querySelector('.dialog-title');
        const messageEl = document.getElementById('confirmMessage');
        const cancelBtn = document.getElementById('confirmCancelBtn');
        const okBtn = document.getElementById('confirmOkBtn');
        
        // Set content
        titleEl.textContent = title;
        messageEl.textContent = message;
        
        // Update button style for danger actions
        if (isDanger) {
            okBtn.classList.add('danger-btn');
        } else {
            okBtn.classList.remove('danger-btn');
        }
        
        // Show dialog
        overlay.classList.add('show');
        dialog.style.display = 'block';
        document.getElementById('promptDialog').style.display = 'none';
        
        // Handle cancel
        const handleCancel = () => {
            overlay.classList.remove('show');
            resolve(false);
            cleanup();
        };
        
        // Handle confirm
        const handleConfirm = () => {
            overlay.classList.remove('show');
            resolve(true);
            cleanup();
        };
        
        // Handle escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                handleCancel();
            }
        };
        
        // Cleanup function
        const cleanup = () => {
            cancelBtn.removeEventListener('click', handleCancel);
            okBtn.removeEventListener('click', handleConfirm);
            document.removeEventListener('keydown', handleEscape);
        };
        
        // Add event listeners
        cancelBtn.addEventListener('click', handleCancel);
        okBtn.addEventListener('click', handleConfirm);
        document.addEventListener('keydown', handleEscape);
        
        // Focus on cancel button initially
        cancelBtn.focus();
    });
}

// Show prompt dialog (for editing)
function showPrompt(title, defaultValue = '') {
    return new Promise((resolve) => {
        const overlay = document.getElementById('dialogOverlay');
        const dialog = document.getElementById('promptDialog');
        const titleEl = dialog.querySelector('.dialog-title');
        const input = document.getElementById('promptInput');
        const cancelBtn = document.getElementById('promptCancelBtn');
        const okBtn = document.getElementById('promptOkBtn');
        
        // Set content
        titleEl.textContent = title;
        input.value = defaultValue;
        
        // Show dialog
        overlay.classList.add('show');
        dialog.style.display = 'block';
        document.getElementById('confirmDialog').style.display = 'none';
        
        // Focus input and select text
        setTimeout(() => {
            input.focus();
            input.select();
        }, 100);
        
        // Handle cancel
        const handleCancel = () => {
            overlay.classList.remove('show');
            resolve(null);
            cleanup();
        };
        
        // Handle confirm
        const handleConfirm = () => {
            const value = input.value.trim();
            overlay.classList.remove('show');
            resolve(value || null);
            cleanup();
        };
        
        // Handle enter key
        const handleEnter = (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleConfirm();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                handleCancel();
            }
        };
        
        // Cleanup function
        const cleanup = () => {
            cancelBtn.removeEventListener('click', handleCancel);
            okBtn.removeEventListener('click', handleConfirm);
            input.removeEventListener('keydown', handleEnter);
        };
        
        // Add event listeners
        cancelBtn.addEventListener('click', handleCancel);
        okBtn.addEventListener('click', handleConfirm);
        input.addEventListener('keydown', handleEnter);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Add task on button click
    addTaskBtn.addEventListener('click', addTask);
    
    // Add task on Enter key
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterTasks(btn.dataset.filter);
        });
    });
    
    // Clear buttons
    clearCompletedBtn.addEventListener('click', clearCompleted);
    clearAllBtn.addEventListener('click', clearAll);
    
    // Focus input on load
    taskInput.focus();
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(style);

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

