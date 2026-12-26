// Application To-Do List avec sauvegarde localStorage.
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const remainingCount = document.getElementById("remainingCount");
const emptyMessage = document.getElementById("emptyMessage");
const filterButtons = document.getElementsByClassName("filter");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function renderTasks() {
  taskList.textContent = "";
  let restantes = 0;
  let visibles = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (!tasks[i].done) restantes++;
    const correspond = currentFilter === "all" ||
      (currentFilter === "active" && !tasks[i].done) ||
      (currentFilter === "done" && tasks[i].done);
    if (!correspond) continue;
    visibles++;
    const ligne = document.createElement("li");
    ligne.className = tasks[i].done ? "task-item done" : "task-item";
    const caseCoche = document.createElement("input");
    caseCoche.type = "checkbox";
    caseCoche.checked = tasks[i].done;
    caseCoche.setAttribute("aria-label", "Marquer comme terminée");
    caseCoche.addEventListener("change", function() {
      tasks[i].done = caseCoche.checked;
      saveTasks();
      renderTasks();
    });
    const texte = document.createElement("span");
    texte.textContent = tasks[i].text;
    const supprimer = document.createElement("button");
    supprimer.type = "button";
    supprimer.className = "delete-button";
    supprimer.textContent = "Supprimer";
    supprimer.addEventListener("click", function() {
      tasks.splice(i, 1);
      saveTasks();
      renderTasks();
    });
    ligne.appendChild(caseCoche);
    ligne.appendChild(texte);
    ligne.appendChild(supprimer);
    taskList.appendChild(ligne);
  }
  remainingCount.textContent = restantes + (restantes > 1 ? " tâches restantes" : " tâche restante");
  emptyMessage.hidden = visibles !== 0;
}
taskForm.addEventListener("submit", function(event) {
  event.preventDefault();
  const texte = taskInput.value.trim();
  if (texte === "") {
    taskInput.focus();
    return;
  }
  tasks.push({text: texte, done: false});
  taskInput.value = "";
  saveTasks();
  renderTasks();
});
for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function() {
    currentFilter = filterButtons[i].getAttribute("data-filter");
    for (let j = 0; j < filterButtons.length; j++) filterButtons[j].classList.remove("active");
    filterButtons[i].classList.add("active");
    renderTasks();
  });
}
renderTasks();
