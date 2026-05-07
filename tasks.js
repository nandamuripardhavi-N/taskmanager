// =========================
// DATABASE
// =========================

let tasks = JSON.parse(
  localStorage.getItem("tasks")
) || [];

// =========================
// ELEMENTS
// =========================

const taskList =
  document.getElementById("taskList");

const taskModal =
  document.getElementById("taskModal");

const openModalBtn =
  document.getElementById("openModalBtn");

const saveTaskBtn =
  document.getElementById("saveTaskBtn");

const searchInput =
  document.getElementById("searchInput");

const filterSelect =
  document.getElementById("filterSelect");

// =========================
// OPEN MODAL
// =========================

openModalBtn.addEventListener("click", () => {

  taskModal.style.display = "flex";

});

// =========================
// CLOSE MODAL
// =========================

window.addEventListener("click", (e) => {

  if(e.target === taskModal){

    taskModal.style.display = "none";

  }

});

// =========================
// SAVE TASK
// =========================

saveTaskBtn.addEventListener("click", () => {

  const title =
    document.getElementById("taskTitle").value;

  const dueDate =
    document.getElementById("taskDate").value;

  const priority =
    document.getElementById("taskPriority").value;

  if(title.trim() === "") return;

  const task = {

    title: title,
    dueDate: dueDate,
    priority: priority,
    completed: false

  };

  tasks.push(task);

  saveTasks();

  renderTasks();

  taskModal.style.display = "none";

});

// =========================
// SAVE TO STORAGE
// =========================

function saveTasks(){

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}

// =========================
// DELETE TASK
// =========================

function deleteTask(index){

  tasks.splice(index, 1);

  saveTasks();

  renderTasks();

}

// =========================
// COMPLETE TASK
// =========================

function completeTask(index){

  tasks[index].completed =
    !tasks[index].completed;

  saveTasks();

  renderTasks();

}

// =========================
// CHECK OVERDUE
// =========================

function isOverdue(date){

  if(!date) return false;

  const today =
    new Date().toISOString().split("T")[0];

  return date < today;

}

// =========================
// RENDER TASKS
// =========================

function renderTasks(){

  taskList.innerHTML = "";

  const search =
    searchInput.value.toLowerCase();

  const filter =
    filterSelect.value;

  tasks.forEach((task, index) => {

    // SEARCH

    if(
      !task.title.toLowerCase().includes(search)
    ){
      return;
    }

    // FILTER

    if(filter === "completed" && !task.completed){
      return;
    }

    if(filter === "pending" && task.completed){
      return;
    }

    if(filter === "overdue" && !isOverdue(task.dueDate)){
      return;
    }

    const card =
      document.createElement("div");

    card.classList.add("task-card");

    if(task.completed){

      card.classList.add("task-completed");

    }

    card.innerHTML = `

      <div class="task-info">

        <h3>${task.title}</h3>

        <p>Due: ${task.dueDate || "No date"}</p>

        <span class="priority ${task.priority.toLowerCase()}">
          ${task.priority}
        </span>

        ${
          isOverdue(task.dueDate) && !task.completed
          ? `<div class="overdue-label">Overdue</div>`
          : ""
        }

      </div>

      <div class="task-buttons">

        <button
          onclick="completeTask(${index})"
        >
          ${task.completed ? "Undo" : "Complete"}
        </button>

        <button
          onclick="deleteTask(${index})"
          class="delete-btn"
        >
          Delete
        </button>

      </div>

    `;

    taskList.appendChild(card);

  });

}

// =========================
// SEARCH + FILTER
// =========================

searchInput.addEventListener(
  "input",
  renderTasks
);

filterSelect.addEventListener(
  "change",
  renderTasks
);

// INITIAL RENDER

renderTasks();