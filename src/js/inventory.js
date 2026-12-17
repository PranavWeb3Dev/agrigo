const addProduct = document.querySelector("#addProduct");
const addTask = document.querySelector("#addTask");
const taskList = document.querySelector("#taskList");
const errorMessage = document.querySelector(".error-message");
const body = document.querySelector("body");
let tostifyContainer = document.createElement("div");
let tostifyMessage = document.createElement("p");
tostifyContainer.classList.add("tostify-container");
tostifyContainer.classList.remove("removeTostify");
tostifyMessage.classList.add("tostify-message");
tostifyMessage.textContent = "Product Invetory Is Empty";
tostifyContainer.appendChild(tostifyMessage);
body.appendChild(tostifyContainer);

// Initalize the array
let addTaskLists = [];
try {
  addTaskLists = JSON.parse(localStorage.getItem("products")) || [];
} catch (error) {
  console.error("Invalid products data:", error);
}

// Add the tasks
addTask.addEventListener("click", (e) => {
  e.preventDefault();
  if (addProduct.value.trim() === "") {
    errorMessage.classList.remove("hidden");
    errorMessage.textContent = "Please Add Product";
  } else {
    errorMessage.classList.add("hidden");
    let newProduct = addProduct.value;
    addTaskLists.push(newProduct);
    localStorage.setItem("products", JSON.stringify(addTaskLists));
    displaytaskList();
    checkIventory();
    addProduct.value = "";
  }
});

// Display the tasks
function displaytaskList() {
  taskList.innerHTML = "";
  addTaskLists.forEach((item) => {
    let newItem = document.createElement("li");
    let newSpan = document.createElement("span");
    let editText = document.createElement("button");
    editText.classList.add(
      "editBtn",
      "py-2",
      "px-3",
      "text-md",
      "bg-blue-500",
      "text-white",
      "font-heading",
      "font-medium",
      "hover:bg-700",
      "rounded-3",
      "cursor-pointer",
    );
    newItem.classList.add(
      "listItem",
      "text-body-lg",
      "text-secondary",
      "font-medium",
      "mb-4",
      "flex",
      "gap-4",
      "items-center",
    );
    let delButton = document.createElement("button");
    delButton.classList.add(
      "deletBtn",
      "py-2",
      "px-3",
      "text-md",
      "bg-red-500",
      "text-white",
      "font-heading",
      "font-medium",
      "hover:bg-700",
      "rounded-3",
      "cursor-pointer",
    );
    delButton.textContent = "Delete Task";
    editText.textContent = "Edit Task";
    newSpan.textContent = item;
    newItem.appendChild(newSpan);
    newItem.appendChild(delButton);
    newItem.appendChild(editText);
    taskList.appendChild(newItem);
  });
}

// Delete the task Functionlity

taskList.addEventListener("click", (event) => {
  let delButton = event.target.closest(".deletBtn");
  if (delButton) {
    const delArray = Array.from(taskList.children);
    const listItem = delButton.closest("li");
    let listIndex = delArray.indexOf(listItem);
    if (listIndex > -1) {
      addTaskLists.splice(listIndex, 1);
      displaytaskList();
      localStorage.setItem("products", JSON.stringify(addTaskLists));
      checkIventory();
    }
  }
  let updateContent = event.target.closest(".editBtn");
  if (updateContent) {
    updateTask(updateContent);
  }
});

function checkIventory() {
  if (addTaskLists.length === 0) {
    tostifyContainer.classList.remove("removeTostify");
  } else {
    tostifyContainer.classList.add("removeTostify");
  }
}

function updateTask(updateContent) {
  let listContent = updateContent.closest("li");
  let oldContent = listContent.querySelector("span").textContent;
  addProduct.value = oldContent;
  const updateArr = Array.from(taskList.children);
  console.log(updateArr);
}

document.addEventListener("DOMContentLoaded", () => {
  displaytaskList();
  checkIventory();
});
