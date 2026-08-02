const API_URL = "http://localhost:3000/api/tasks";

const form = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const priorityInput = document.getElementById("priority");
const taskList = document.getElementById("task-list");
const filterPriority = document.getElementById("filter-priority");
const filterCompleted = document.getElementById("filter-completed");

// --- Fetch and render tasks (GET) ---
async function loadTasks() {
  const params = new URLSearchParams();
  if (filterPriority.value) params.append("priority", filterPriority.value);
  if (filterCompleted.value) params.append("completed", filterCompleted.value);

  const res = await fetch(`${API_URL}?${params.toString()}`);
  const tasks = await res.json();

  taskList.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";
    li.innerHTML = `
      <input type="checkbox" ${task.completed ? "checked" : ""} data-id="${task.id}" class="toggle" />
      <span class="title">${task.title}</span>
      <span class="priority ${task.priority}">${task.priority}</span>
      <button class="delete-btn" data-id="${task.id}">✕</button>
    `;
    taskList.appendChild(li);
  });
}

// --- Create a task (POST) ---
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: titleInput.value,
      priority: priorityInput.value,
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    alert(err.error);
    return;
  }

  titleInput.value = "";
  priorityInput.value = "";
  loadTasks();
});

// --- Toggle completed (PATCH) + Delete (DELETE) ---
taskList.addEventListener("click", async (e) => {
  if (e.target.classList.contains("toggle")) {
    const id = e.target.dataset.id;
    await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: e.target.checked }),
    });
    loadTasks();
  }

  if (e.target.classList.contains("delete-btn")) {
    const id = e.target.dataset.id;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadTasks();
  }
});

filterPriority.addEventListener("change", loadTasks);
filterCompleted.addEventListener("change", loadTasks);

loadTasks();