const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");
const emptyState = document.getElementById("emptyState");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() { localStorage.setItem("tasks", JSON.stringify(tasks)); }

function updateCounter() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    taskCounter.textContent = `${total} ${total===1? 'Task':'Tasks'} | ${completed} Completed`;
    emptyState.style.display = total === 0 ? 'block' : 'none';
}

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task' + (task.completed ? ' completed' : '');

        const left = document.createElement('div');
        left.className = 'task-left';

        const completeBtn = document.createElement('button');
        completeBtn.className = 'complete-btn' + (task.completed ? '' : ' inactive');
        completeBtn.innerHTML = task.completed ? '✓' : '○';
        completeBtn.title = task.completed ? 'Mark as not completed' : 'Mark as completed';
        completeBtn.onclick = () => toggleComplete(index);

        const span = document.createElement('div');
        span.className = 'task-text';
        span.textContent = task.text;

        left.appendChild(completeBtn);
        left.appendChild(span);

        const actions = document.createElement('div');

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '✕';
        deleteBtn.title = 'Delete task';
        deleteBtn.onclick = () => deleteTask(index, li);

        actions.appendChild(deleteBtn);

        li.appendChild(left);
        li.appendChild(actions);
        taskList.appendChild(li);
    });

    updateCounter();
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;
    tasks.push({ text, completed: false });
    saveTasks(); renderTasks(); taskInput.value = '';
    taskInput.focus();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks(); renderTasks();
}

function deleteTask(index, element) {
    element.classList.add('fade-out');
    setTimeout(() => { tasks.splice(index,1); saveTasks(); renderTasks(); }, 200);
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e){ if(e.key === 'Enter') addTask(); });

renderTasks();
