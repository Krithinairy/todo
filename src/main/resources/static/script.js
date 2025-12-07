const apiUrl = "http://localhost:8080/tasks";

async function getTasks() {
    const response = await fetch(apiUrl);
    const tasks = await response.json();
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "task-card";
        div.innerHTML = `
            <div>
                <h3>${task.title}</h3>
                <p>${task.description}</p>
                <p class="status-${task.status.replace(" ", "")}">Status: ${task.status}</p>
            </div>
            <div>
                <button onclick="updateTask(${task.id}, 'in progress')">⏳ Progress</button>
                <button onclick="updateTask(${task.id}, 'completed')">✅ Done</button>
                <button onclick="deleteTask(${task.id})">🗑️ Delete</button>
            </div>
        `;
        list.appendChild(div);
    });
}

async function addTask() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const status = document.getElementById("status").value;

    if (!title.trim()) {
        alert("Title cannot be empty!");
        return;
    }

    await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, status })
    });

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    getTasks();
}

async function updateTask(id, newStatus) {
    const response = await fetch(`${apiUrl}/${id}`);
    const task = await response.json();

    await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: task.title,
            description: task.description,
            status: newStatus
        })
    });

    getTasks();
}

async function deleteTask(id) {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    getTasks();
}

getTasks(); // Load tasks initially
