document.addEventListener("DOMContentLoaded", loadTasks);

function getTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    if (!tasks || !tasks.pending || !tasks.completed) {
        tasks = { pending: [], completed: [] };
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
    return tasks;
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();
    if (taskText === "") return;

    let tasks = getTasks();
    tasks.pending.push(taskText);
    saveTasks(tasks);

    taskInput.value = "";
    loadTasks();
}

function completeTask(index) {
    let tasks = getTasks();
    let completedTask = tasks.pending.splice(index, 1)[0];
    tasks.completed.push(completedTask);
    saveTasks(tasks);
    loadTasks();
}

function deletePendingTask(index) {
    let tasks = getTasks();
    tasks.pending.splice(index, 1);
    saveTasks(tasks);
    loadTasks();
}

function deleteCompletedTask(index) {
    let tasks = getTasks();
    tasks.completed.splice(index, 1);
    saveTasks(tasks);
    loadTasks();
}

function loadTasks() {
    let tasks = getTasks();
    let taskList = document.getElementById("taskList");
    let pendingLabel = document.getElementById("pendingLabel");

    // Show/hide "Pending Tasks" label
    pendingLabel.style.display = tasks.pending.length > 0 ? "block" : "none";

    // Load Pending Tasks
    taskList.innerHTML = "";
    tasks.pending.forEach((task, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            <span>${task}</span>
            <div class="button-group">
                <button class="complete-btn" onclick="completeTask(${index})">✔</button>
                <button class="delete-btn" onclick="deletePendingTask(${index})">❌</button>
            </div>
        `;
        taskList.appendChild(li);
    });

    // Load Completed Tasks
    let completedList = document.getElementById("completedList");
    completedList.innerHTML = "";
    tasks.completed.forEach((task, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            <span>${task}</span>
            <button class="delete-btn" onclick="deleteCompletedTask(${index})">❌</button>
        `;
        completedList.appendChild(li);
    });
}
