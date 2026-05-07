// =========================
// DATABASE
// =========================

let projects = JSON.parse(
  localStorage.getItem("projects")
) || [];

const currentProjectId =
  Number(
    localStorage.getItem("currentProject")
  );

const currentProject =
  projects.find(
    project => project.id === currentProjectId
  );

// =========================
// ELEMENTS
// =========================

const projectTitle =
  document.getElementById("projectTitle");

const projectTaskList =
  document.getElementById("projectTaskList");

const emptyTasks =
  document.getElementById("emptyTasks");

const taskModal =
  document.getElementById("taskModal");

const openTaskModal =
  document.getElementById("openTaskModal");

const saveTaskButton =
  document.getElementById("saveTaskButton");

// =========================
// TITLE
// =========================

projectTitle.textContent =
  currentProject.name;

// =========================
// OPEN MODAL
// =========================

openTaskModal.addEventListener("click", () => {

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

saveTaskButton.addEventListener("click", () => {

  const title =
    document.getElementById(
      "taskTitleInput"
    ).value;

  const dueDate =
    document.getElementById(
      "taskDateInput"
    ).value;

  const priority =
    document.getElementById(
      "taskPriorityInput"
    ).value;

  if(title.trim() === "") return;

  const task = {

    id: Date.now(),

    title: title,

    dueDate: dueDate,

    priority: priority,

    completed: false

  };

  currentProject.tasks.push(task);

  saveProjects();

  renderTasks();

  taskModal.style.display = "none";

});

// =========================
// SAVE DATABASE
// =========================

function saveProjects(){

  localStorage.setItem(
    "projects",
    JSON.stringify(projects)
  );

}

// =========================
// COMPLETE TASK
// =========================

function completeTask(id){

  const task =
    currentProject.tasks.find(
      task => task.id === id
    );

  task.completed = !task.completed;

  saveProjects();

  renderTasks();

}

// =========================
// DELETE TASK
// =========================

function deleteTask(id){

  currentProject.tasks =
    currentProject.tasks.filter(
      task => task.id !== id
    );

  saveProjects();

  renderTasks();

}

// =========================
// RENDER TASKS
// =========================

function renderTasks(){

  projectTaskList.innerHTML = "";

  if(currentProject.tasks.length === 0){

    emptyTasks.style.display = "block";

  } else {

    emptyTasks.style.display = "none";

  }

  currentProject.tasks.forEach(task => {

    const card =
      document.createElement("div");

    card.classList.add("task-card");

    if(task.completed){

      card.classList.add("task-completed");

    }

    card.innerHTML = `

      <div class="task-info">

        <h3>${task.title}</h3>

        <p>Due: ${task.dueDate}</p>

        <span class="priority ${task.priority.toLowerCase()}">
          ${task.priority}
        </span>

      </div>

      <div class="task-buttons">

        <button
          onclick="completeTask(${task.id})"
        >
          ${
            task.completed
            ? "Undo"
            : "Complete"
          }
        </button>

        <button
          onclick="deleteTask(${task.id})"
          class="delete-btn"
        >
          Delete
        </button>

      </div>

    `;

    projectTaskList.appendChild(card);

  });

}

// INITIAL RENDER

renderTasks();