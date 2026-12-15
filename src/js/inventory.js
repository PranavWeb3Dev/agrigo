const addProduct = document.querySelector("#addProduct");
const addTask = document.querySelector("#addTask");
const taskList = document.querySelector("#taskList");
const errorMessage = document.querySelector(".error-message");

const addTaskLists = JSON.parse(localStorage.getItem("products")) || [];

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
    addProduct.value = "";
    // newItem.textContent = newProduct;
    // newItem.appendChild(delButton);
  }
});

function displaytaskList() {
  taskList.innerHTML = "";
  addTaskLists.forEach((item) => {
    let newItem = document.createElement("li");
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
    );
    delButton.textContent = "Delete Task";
    newItem.textContent = item;
    newItem.appendChild(delButton);
    taskList.appendChild(newItem);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  displaytaskList();
});

taskList.addEventListener("click", (e) => {
  if (e.target.closest(".deletBtn")) {
    let removedItem = e.target.parentElement.textContent;
    console.log(removedItem);
  }
});
