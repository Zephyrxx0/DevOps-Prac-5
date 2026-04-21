export function getTaskCountMessage(taskCount) {
  if (!Number.isInteger(taskCount) || taskCount < 0) {
    throw new Error("taskCount must be a non-negative integer");
  }
  return `Total tasks: ${taskCount}`;
}

export function setupTaskCounter(documentRef) {
  const input = documentRef.getElementById("taskInput");
  const addTaskBtn = documentRef.getElementById("addTaskBtn");
  const taskCountEl = documentRef.getElementById("taskCount");

  let tasks = 0;

  addTaskBtn.addEventListener("click", () => {
    const value = input.value.trim();
    if (!value) {
      return;
    }
    tasks += 1;
    taskCountEl.textContent = getTaskCountMessage(tasks);
    input.value = "";
  });
}
