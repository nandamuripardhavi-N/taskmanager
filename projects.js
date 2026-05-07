// =========================
// DATABASE
// =========================

let projects = JSON.parse(
  localStorage.getItem("projects")
) || [];

// =========================
// ELEMENTS
// =========================

const projectsGrid =
document.getElementById("projectsGrid");

const emptyProjects =
document.getElementById("emptyProjects");

const projectModal =
document.getElementById("projectModal");

const openProjectModal =
document.getElementById("openProjectModal");

const saveProjectBtn =
document.getElementById("saveProjectBtn");

// INPUTS

const projectName =
document.getElementById("projectName");

const projectTeam =
document.getElementById("projectTeam");

const projectDeadline =
document.getElementById("projectDeadline");

const projectStatus =
document.getElementById("projectStatus");

const projectDescription =
document.getElementById("projectDescription");

// =========================
// OPEN MODAL
// =========================

openProjectModal.addEventListener("click", () => {

  projectModal.style.display = "flex";

});

// =========================
// CLOSE MODAL
// =========================

window.addEventListener("click", (e) => {

  if(e.target === projectModal){

    projectModal.style.display = "none";

  }

});

// =========================
// SAVE PROJECT
// =========================

saveProjectBtn.addEventListener("click", () => {

  const name =
  projectName.value.trim();

  const team =
  projectTeam.value.trim();

  const deadline =
  projectDeadline.value;

  const status =
  projectStatus.value;

  const description =
  projectDescription.value.trim();

  // VALIDATION

  if(
    name === "" ||
    team === "" ||
    deadline === "" ||
    description === ""
  ){

    alert("Please fill all fields");
    return;

  }

  // PROJECT OBJECT

  const project = {

    id: Date.now(),

    name: name,

    team: team,

    deadline: deadline,

    status: status,

    description: description,

    progress: 70,

    createdAt: new Date().toLocaleDateString(),

    tasks: []

  };

  // PUSH

  projects.push(project);

  saveProjects();

  renderProjects();

  // CLEAR INPUTS

  projectName.value = "";

  projectTeam.value = "";

  projectDeadline.value = "";

  projectStatus.value = "Planning";

  projectDescription.value = "";

  // CLOSE MODAL

  projectModal.style.display = "none";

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
// DELETE PROJECT
// =========================

function deleteProject(id){

  projects = projects.filter(
    project => project.id !== id
  );

  saveProjects();

  renderProjects();

}

// =========================
// STATUS COLORS
// =========================

function getStatusClass(status){

  if(status === "Completed"){

    return "status-completed";

  }

  if(status === "In Progress"){

    return "status-progress";

  }

  return "status-planning";

}

// =========================
// RENDER PROJECTS
// =========================

function renderProjects(){

  projectsGrid.innerHTML = "";

  // EMPTY STATE

  if(projects.length === 0){

    emptyProjects.style.display = "block";

  } else {

    emptyProjects.style.display = "none";

  }

  // LOOP

  projects.forEach(project => {

    const card =
    document.createElement("div");

    card.classList.add("project-card");

    card.innerHTML = `

      <div class="project-card-top">

        <h3>${project.name}</h3>

        <span class="
          project-status
          ${getStatusClass(project.status)}
        ">
          ${project.status}
        </span>

      </div>

      <p class="project-description">

        ${project.description}

      </p>

      <div class="project-details">

        <p>
          <strong>Team:</strong>
          ${project.team}
        </p>

        <p>
          <strong>Deadline:</strong>
          ${project.deadline}
        </p>

        <p>
          <strong>Created:</strong>
          ${project.createdAt}
        </p>

      </div>

      <!-- PROGRESS -->

      <div class="project-progress">

        <div
          class="project-progress-fill"
          style="width:${project.progress}%"
        ></div>

      </div>

      <div class="project-footer">

        <span>
          ${project.tasks.length} Tasks
        </span>

        <div class="project-buttons">

          <button
            onclick="openProject(${project.id})"
            class="open-btn"
          >
            Open
          </button>

          <button
            onclick="deleteProject(${project.id})"
            class="delete-project"
          >
            Delete
          </button>

        </div>

      </div>

    `;

    projectsGrid.appendChild(card);

  });

}

// =========================
// OPEN PROJECT
// =========================

function openProject(id){

  localStorage.setItem(
    "currentProject",
    id
  );

  window.location.href =
  "project-details.html";

}

// =========================
// INITIAL RENDER
// =========================

renderProjects();