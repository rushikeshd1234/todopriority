let tasks = [];

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let priorityInput = document.getElementById("priorityInput");

    let taskText = taskInput.value;
    let priorityValue = priorityInput.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        priority: parseInt(priorityValue)
    });

    taskInput.value = "";

    sortTasks();
    displayTasks();
}

function sortTasks() {
    tasks.sort((a, b) => a.priority - b.priority);
}

function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let priorityClass = "";
        if (task.priority === 1) priorityClass = "high";
        else if (task.priority === 2) priorityClass = "medium";
        else priorityClass = "low";

        li.className = priorityClass;

        li.innerHTML = `
            ${task.text}
            <button class="delete" onclick="deleteTask(${index})">X</button>
        `;

        taskList.appendChild(li);
    });
}

function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}
