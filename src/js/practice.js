const taskInput = document.querySelector("#taskInput");
const addtask = document.querySelector("#addTask");
const taskList = document.querySelector("#taskList");

addtask.addEventListener("click", () => {
  if (taskInput.value.trim() === "") {
    alert("Please add Task!!!!");
  } else {
    let createList = document.createElement("li");
    let delButton = document.createElement("button");
    delButton.classList.add("delButton");
    createList.textContent = taskInput.value;
    createList.appendChild(delButton);
    taskList.appendChild(createList);
    taskInput.value = "";
  }
});

taskList.addEventListener("click", function (event) {
  if (event.target.closest(".delButton")) {
    event.target.parentElement.remove();
  }
  if (event.target.matches("li")) {
    event.target.classList.toggle("completed");
  }
});
