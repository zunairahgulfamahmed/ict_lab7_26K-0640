const tasks = [];

function addTask(task) {
  if (task.trim() === "") {
    console.log("Cannot add an empty task.");
    return;
  }
  if (tasks.includes(task)) {
    console.log("Task already exists: " + task);
    return;
  }
  tasks.push(task);
  console.log("Task added: " + task);
}

function markDone(index) {
  if (index < 0 || index >= tasks.length) {
    console.log("Error: invalid index.");
    return;
  }
  tasks[index] = "[Done] " + tasks[index];
}

function updateTask(index, newText) {
  if (index < 0 || index >= tasks.length) {
    console.log("Error: invalid index.");
    return;
  }
  tasks[index] = newText;
}

function countPending() {
  return tasks.filter(function (t) {
    return !t.startsWith("[Done] ");
  }).length;
}

function clearTasks() {
  tasks.length = 0;
  
}


addTask("Study PF");
addTask("Finish assignment");
addTask("Buy groceries");
addTask("Call a friend");
addTask("Study PF");
addTask("");
console.log(tasks);

markDone(0);
updateTask(1, "Finish JavaScript assignment");
markDone(10);
updateTask(10, "Invalid");
console.log(tasks);

console.log("Pending tasks:", countPending());

clearTasks();
console.log(tasks);