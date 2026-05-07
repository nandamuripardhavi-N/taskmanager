// =========================
// DATABASE
// =========================

let team = JSON.parse(
  localStorage.getItem("team")
) || [];

// =========================
// ELEMENTS
// =========================

const teamGrid =
  document.getElementById("teamGrid");

const emptyTeam =
  document.getElementById("emptyTeam");

const teamModal =
  document.getElementById("teamModal");

const openTeamModal =
  document.getElementById("openTeamModal");

const saveMemberBtn =
  document.getElementById("saveMemberBtn");

// =========================
// OPEN MODAL
// =========================

openTeamModal.addEventListener("click", () => {

  teamModal.style.display = "flex";

});

// =========================
// CLOSE MODAL
// =========================

window.addEventListener("click", (e) => {

  if(e.target === teamModal){

    teamModal.style.display = "none";

  }

});

// =========================
// SAVE MEMBER
// =========================

saveMemberBtn.addEventListener("click", () => {

  const name =
    document.getElementById("memberName").value;

  const email =
    document.getElementById("memberEmail").value;

  if(name.trim() === "") return;

  const member = {

    id: Date.now(),

    name: name,

    email: email

  };

  team.push(member);

  saveTeam();

  renderTeam();

  teamModal.style.display = "none";

});

// =========================
// SAVE DATABASE
// =========================

function saveTeam(){

  localStorage.setItem(
    "team",
    JSON.stringify(team)
  );

}

// =========================
// DELETE MEMBER
// =========================

function deleteMember(id){

  team = team.filter(
    member => member.id !== id
  );

  saveTeam();

  renderTeam();

}

// =========================
// RENDER TEAM
// =========================

function renderTeam(){

  teamGrid.innerHTML = "";

  if(team.length === 0){

    emptyTeam.style.display = "block";

  } else {

    emptyTeam.style.display = "none";

  }

  team.forEach(member => {

    const card =
      document.createElement("div");

    card.classList.add("team-card");

    card.innerHTML = `

      <h3>${member.name}</h3>

      <p>${member.email}</p>

      <button
        class="delete-member"
        onclick="deleteMember(${member.id})"
      >
        Delete
      </button>

    `;

    teamGrid.appendChild(card);

  });

}

// INITIAL RENDER

renderTeam();