// Environment Configuration (simulated .env loading)
const ENV = {
    ADD_TASK_API: 'https://api.todoapp.com/tasks',
    MARK_DONE_API: 'https://api.todoapp.com/tasks/{id}/complete',
    FETCH_TASKS_API: 'https://api.todoapp.com/tasks',
    DELETE_TASK_API: 'https://api.todoapp.com/tasks/{id}',
    API_KEY: 'your_api_key_here'
};

// Application State
let tasks = {
    notDone: [],
    done: []
};

let currentPage = 'not-done';
let taskIdCounter = 1;

// Color palette for task cards
const colors = ['purple', 'blue', 'teal', 'orange', 'pink', 'green'];

// DOM Elements
const toggleOptions = document.querySelectorAll('.toggle-option');
const pagesSections = document.querySelectorAll('.page-section');
const addTaskForm = document.getElementById('add-task-form');
const taskInput = document.getElementById('task-input');
const notDoneTasksContainer = document.getElementById('not-done-tasks');
const doneTasksContainer = document.getElementById('done-tasks');
const notDoneEmpty = document.getElementById('not-done-empty');
const doneEmpty = document.getElementById('done-empty');
const messagesContainer = document.getElementById('messages');

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadTasksFromStorage();
    updateUI();
});

function initializeApp() {
    // Setup toggle navigation
    toggleOptions.forEach(option => {
        option.addEventListener('click', () => {
            const page = option.dataset.page;
            switchPage(page);
        });
    });

    // Setup form submission
    addTaskForm.addEventListener('submit', handleAddTask);

    // Load tasks on app start (simulate API call)
    simulateLoadTasks();
}

function switchPage(page) {
    currentPage = page;
    
    // Update toggle buttons
    toggleOptions.forEach(option => {
        option.classList.toggle('active', option.dataset.page === page);
    });

    // Update page sections
    pagesSections.forEach(section => {
        section.classList.toggle('active', section.id === `${page}-page`);
    });

    updateUI();
}

async function handleAddTask(e) {
    e.preventDefault();
    
    const taskText = taskInput.value.trim();
    if (!taskText) return;

    const submitBtn = e.target.querySelector('.add-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    
    // Show loading state
    btnText.innerHTML = '<div class="loading"></div>';
    submitBtn.disabled = true;

    try {
        // Simulate API call
        await simulateApiCall(ENV.ADD_TASK_API, {
            method: 'POST',
            body: { text: taskText }
        });

        // Create new task
        const newTask = {
            id: taskIdCounter++,
            text: taskText,
            createdAt: new Date().toISOString(),
            color: colors[Math.floor(Math.random() * colors.length)]
        };

        tasks.notDone.push(newTask);
        saveTasksToStorage();
        updateUI();
        
        // Clear form
        taskInput.value = '';
        showMessage('Task added successfully!', 'success');

    } catch (error) {
        console.error('Error adding task:', error);
        showMessage('Failed to add task. Please try again.', 'error');
    } finally {
        // Reset button state
        btnText.textContent = 'Add Task';
        submitBtn.disabled = false;
    }
}

async function markTaskDone(taskId) {
    try {
        // Simulate API call
        await simulateApiCall(ENV.MARK_DONE_API.replace('{id}', taskId), {
            method: 'PUT'
        });

        // Move task from notDone to done
        const taskIndex = tasks.notDone.findIndex(task => task.id === taskId);
        if (taskIndex !== -1) {
            const task = tasks.notDone.splice(taskIndex, 1)[0];
            task.completedAt = new Date().toISOString();
            tasks.done.push(task);
            
            saveTasksToStorage();
            updateUI();
            showMessage('Task completed! 🎉', 'success');
        }
    } catch (error) {
        console.error('Error marking task as done:', error);
        showMessage('Failed to complete task. Please try again.', 'error');
    }
}

async function deleteTask(taskId, fromDone = false) {
    try {
        // Simulate API call
        await simulateApiCall(ENV.DELETE_TASK_API.replace('{id}', taskId), {
            method: 'DELETE'
        });

        // Remove task from appropriate array
        const taskArray = fromDone ? tasks.done : tasks.notDone;
        const taskIndex = taskArray.findIndex(task => task.id === taskId);
        
        if (taskIndex !== -1) {
            taskArray.splice(taskIndex, 1);
            saveTasksToStorage();
            updateUI();
            showMessage('Task deleted successfully!', 'success');
        }
    } catch (error) {
        console.error('Error deleting task:', error);
        showMessage('Failed to delete task. Please try again.', 'error');
    }
}

function createTaskCard(task, isDone = false) {
    const card = document.createElement('div');
    card.className = `task-card color-${task.color} fade-in`;
    
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    card.innerHTML = `
        <div class="task-content">
            <div class="task-title">${escapeHtml(task.text)}</div>
            <div class="task-meta">
                <span>Created: ${formatDate(task.createdAt)}</span>
                ${isDone ? `<span>✅ ${formatDate(task.completedAt)}</span>` : ''}
            </div>
        </div>
        <div class="task-actions">
            ${!isDone ? `
                <button class="done-btn" onclick="markTaskDone(${task.id})">
                    ✓ Done
                </button>
            ` : ''}
            <button class="delete-btn" onclick="deleteTask(${task.id}, ${isDone})">
                🗑 Delete
            </button>
        </div>
    `;

    return card;
}

function updateUI() {
    // Clear containers
    notDoneTasksContainer.innerHTML = '';
    doneTasksContainer.innerHTML = '';

    // Render not done tasks
    if (tasks.notDone.length === 0) {
        notDoneEmpty.style.display = 'block';
        notDoneTasksContainer.style.display = 'none';
    } else {
        notDoneEmpty.style.display = 'none';
        notDoneTasksContainer.style.display = 'grid';
        
        tasks.notDone.forEach(task => {
            const taskCard = createTaskCard(task, false);
            notDoneTasksContainer.appendChild(taskCard);
        });
    }

    // Render done tasks
    if (tasks.done.length === 0) {
        doneEmpty.style.display = 'block';
        doneTasksContainer.style.display = 'none';
    } else {
        doneEmpty.style.display = 'none';
        doneTasksContainer.style.display = 'grid';
        
        tasks.done.forEach(task => {
            const taskCard = createTaskCard(task, true);
            doneTasksContainer.appendChild(taskCard);
        });
    }
}

function showMessage(text, type = 'success') {
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.textContent = text;
    
    messagesContainer.appendChild(message);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        message.remove();
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Simulate API calls (since we don't have real APIs)
async function simulateApiCall(url, options = {}) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 500));
    
    // Simulate occasional failures (5% chance)
    if (Math.random() < 0.05) {
        throw new Error('Network error');
    }
    
    return { success: true };
}

async function simulateLoadTasks() {
    try {
        // Simulate API call to fetch tasks
        await simulateApiCall(ENV.FETCH_TASKS_API);
        
        // Load from localStorage if available
        loadTasksFromStorage();
        updateUI();
    } catch (error) {
        console.error('Error loading tasks:', error);
        showMessage('Failed to load tasks from server. Using local data.', 'error');
    }
}

// Local Storage Functions
function saveTasksToStorage() {
    try {
        localStorage.setItem('todoApp_tasks', JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

function loadTasksFromStorage() {
    try {
        const savedTasks = localStorage.getItem('todoApp_tasks');
        if (savedTasks) {
            tasks = JSON.parse(savedTasks);
            // Update counter to avoid ID conflicts
            const allTasks = [...tasks.notDone, ...tasks.done];
            if (allTasks.length > 0) {
                taskIdCounter = Math.max(...allTasks.map(t => t.id)) + 1;
            }
        }
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        tasks = { notDone: [], done: [] };
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter to add task
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (document.activeElement === taskInput && taskInput.value.trim()) {
            addTaskForm.dispatchEvent(new Event('submit'));
        }
    }
    
    // Tab to switch between pages
    if (e.key === 'Tab' && e.altKey) {
        e.preventDefault();
        const nextPage = currentPage === 'not-done' ? 'done' : 'not-done';
        switchPage(nextPage);
    }
});

// Focus task input on page load
setTimeout(() => {
    taskInput.focus();
}, 100);