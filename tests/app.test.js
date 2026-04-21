import { describe, expect, it } from "vitest";
import { getTaskCountMessage, setupTaskCounter } from "../src/app.js";

describe("getTaskCountMessage", () => {
  it("returns message for valid task count", () => {
    expect(getTaskCountMessage(3)).toBe("Total tasks: 3");
  });

  it("throws for invalid values", () => {
    expect(() => getTaskCountMessage(-1)).toThrow();
    expect(() => getTaskCountMessage(1.2)).toThrow();
  });
});

describe("setupTaskCounter", () => {
  it("increments count when a valid task is entered", () => {
    document.body.innerHTML = `
      <input id="taskInput" />
      <button id="addTaskBtn">Add</button>
      <p id="taskCount">Total tasks: 0</p>
    `;

    setupTaskCounter(document);

    const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskCount = document.getElementById("taskCount");

    taskInput.value = "Write pipeline";
    addTaskBtn.click();

    expect(taskCount.textContent).toBe("Total tasks: 1");
  });

  it("ignores blank task entries", () => {
    document.body.innerHTML = `
      <input id="taskInput" />
      <button id="addTaskBtn">Add</button>
      <p id="taskCount">Total tasks: 0</p>
    `;

    setupTaskCounter(document);

    const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskCount = document.getElementById("taskCount");

    taskInput.value = "   ";
    addTaskBtn.click();

    expect(taskCount.textContent).toBe("Total tasks: 0");
  });
});
