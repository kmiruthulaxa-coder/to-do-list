
const field = document.querySelector("#entry");
const addButton = document.querySelector("#add");
const undoButton = document.querySelector("#undo");
const list = document.querySelector("#tasks");
const count = document.querySelector("#count");
const feedback = document.querySelector("#feedback");

// Initial tasks
const tasks = ["Open the notes", "Try the example", "Learn JS"];

// Display tasks
function renderTasks() {
  list.textContent = "";

  for (let i = 0; i < tasks.length; i++) {
    const row = document.createElement("li");
    row.textContent = tasks[i];
    list.append(row);
  }

  // Update task count
  count.textContent =
    tasks.length + (tasks.length === 1 ? " task" : " tasks");

  // Disable undo button when no tasks
  undoButton.disabled = tasks.length === 0;
}

// Add new task
function addTask() {
  const text = field.value.trim();

  if (text === "") {
    feedback.textContent = "Please type a task first";
    return;
  }

  feedback.textContent = "";

  tasks.push(text);
  field.value = "";

  renderTasks();
}

// Remove last task
function removeLast() {
  tasks.pop();
  renderTasks();
}

// Button click events
addButton.addEventListener("click", addTask);
undoButton.addEventListener("click", removeLast);

// Initial display
renderTasks();
