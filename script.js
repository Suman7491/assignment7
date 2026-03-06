const allBtn = document.querySelector("#all");
const completeBtn = document.querySelector("#complete");
const pendingBtn = document.querySelector("#pending");
const searchInput = document.querySelector("#search input");
const themeBtn = document.querySelector("#themeToggle");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
});
let currentFilter = "all";

const form = document.querySelector("#form");
const taskContainer = document.querySelector(".task");

const titleInput = document.querySelector("#taskTitle");
const descInput = document.querySelector("#description");
const dateInput = document.querySelector("#dueDate");
const priorityInput = document.querySelector("select");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ADD TASK
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = titleInput.value.trim();
  const description = descInput.value.trim();
  const dueDate = dateInput.value;
  const priority = priorityInput.value;

  if (title === "") {
    alert("Task title cannot be empty");
    return;
  }

  const taskObj = {
    title,
    description,
    dueDate,
    priority,
    completed: false,
  };

  tasks.push(taskObj);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  renderTasks();

  form.reset();
});

// SHOW TASKS
function renderTasks() {
  taskContainer.innerHTML = "";

  const searchText = searchInput.value.toLowerCase();

  tasks.forEach((task, index) => {
    // FILTER: completed / pending
    if (currentFilter === "complete" && !task.completed) return;
    if (currentFilter === "pending" && task.completed) return;

    // SEARCH FILTER
    if (!task.title.toLowerCase().includes(searchText)) return;

    const div = document.createElement("div");
    div.classList.add("taskmul");

    div.innerHTML = `
      <h4>${task.title}</h4>
      <p>${task.description}</p>
      <p>${task.dueDate}</p>
      <p>Priority: ${task.priority}</p>

      <button onclick="completeTask(${index})">✔</button>
      <button onclick="deleteTask(${index})">🗑</button>
    `;

    if (task.completed) {
      div.style.textDecoration = "line-through";
      div.style.opacity = "0.5";
    }

    taskContainer.appendChild(div);
  });
}

// DELETE TASK
function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// COMPLETE TASK
function completeTask(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}
allBtn.addEventListener("click", function () {
  currentFilter = "all";
  renderTasks();
});

completeBtn.addEventListener("click", function () {
  currentFilter = "complete";
  renderTasks();
});

pendingBtn.addEventListener("click", function () {
  currentFilter = "pending";
  renderTasks();
});
//search
// searchInput.addEventListener("input", function () {
//   renderTasks();
// });
///////////

document.querySelector("#search button").addEventListener("click", function () {
  renderTasks();
});
// LOAD TASKS AFTER REFRESH
renderTasks();
