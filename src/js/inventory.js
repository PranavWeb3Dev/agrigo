const addProduct = document.querySelector("#addProduct");
const addTask = document.querySelector("#addTask");
const taskList = document.querySelector("#taskList");

addTask.addEventListener('click', (event) => {
    event.preventDefault();
    let addList = document.createElement("li");
    addList.textContent = addProduct.value;
    let addDeletBtn = document.createElement("button");
    addDeletBtn.className = "deleteBtn ml-3 py-3 px-8 bg-secondary text-white font-body font-medium border border-secondary";
    addDeletBtn.textContent = "Delete"
    addList.appendChild(addDeletBtn);
    taskList.appendChild(addList);
    addProduct.value = "";
})