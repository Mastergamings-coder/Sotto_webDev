const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Function to add a task
function addTask() {
    const taskInput = document.getElementById('todo-input');
    const deadlineInput = document.getElementById('todo-deadline');
    const todoList = document.getElementById('todo-list');

    if (taskInput.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    // 1. Get the value from the scheduler
    let deadlineText = "No deadline";
    if (deadlineInput.value) {
        const date = new Date(deadlineInput.value);
        deadlineText = "Due: " + date.toLocaleDateString([], { month: 'short', day: 'numeric' }) + 
                       " @ " + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    // 2. Build the list item
    const li = document.createElement('li');
    li.innerHTML = `
        <div class="task-content">
            <span class="task-text">${taskInput.value}</span>
            <div class="status-row">
                <small class="deadline-tag">${deadlineText}</small>
                <small class="done-tag"></small>
            </div>
        </div>
        <button class="delete-btn">Delete</button>
    `;

    // --- Conclude Task Logic ---
const taskContent = li.querySelector('.task-content');
const textElement = li.querySelector('.task-text');
const doneDisplay = li.querySelector('.done-tag');

// Clicking the text triggers the "Conclusion"
textElement.addEventListener('click', function() {
    // Toggle the 'completed-task' class on the parent container
    taskContent.classList.toggle('completed-task');
    
    if (taskContent.classList.contains('completed-task')) {
        const now = new Date();
        const concludedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        doneDisplay.textContent = ` • Concluded: ${concludedTime}`;
    } else {
        // Remove the time if you "uncheck" the task
        doneDisplay.textContent = "";
    }
});

// The delete button remains completely independent
li.querySelector('.delete-btn').addEventListener('click', () => {
    li.style.transform = "translateX(20px)"; // Small exit animation
    li.style.opacity = "0";
    setTimeout(() => li.remove(), 200);
});

    li.querySelector('.delete-btn').addEventListener('click', () => li.remove());

    todoList.appendChild(li);
    
    // Clear the inputs for the next task
    taskInput.value = "";
    deadlineInput.value = "";
}

document.getElementById('add-btn').addEventListener('click', addTask);

function updateDateTime() {
    const now = new Date();

    // Format Date: e.g., "Thursday, Feb 26, 2026"
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').textContent = now.toLocaleDateString(undefined, dateOptions);

    // Format Time: e.g., "1:15:05 PM"
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    document.getElementById('current-time').textContent = now.toLocaleTimeString(undefined, timeOptions);
}

// Update the clock every second
setInterval(updateDateTime, 1000);

// Initialize immediately on load
updateDateTime();