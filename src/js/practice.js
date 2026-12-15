localStorage.setItem("username", "Pranav");

console.log(localStorage.getItem("username"));

let taskLists = ["project", "assignment", "exam"];

let getTasks = JSON.stringify(taskLists);

localStorage.setItem("tasks", getTasks);

const getItems = JSON.parse(localStorage.getItem("tasks"));

getItems.push("JavaScript");

let addNewTask = JSON.stringify(getItems);

localStorage.setItem("tasks", addNewTask);

console.log(JSON.parse(localStorage.getItem("tasks")));

//Delete Items from the ocal storage

const getNewItems = JSON.parse(localStorage.getItem("tasks")) || [];

console.log(getNewItems);

const updatedItems = getNewItems.filter((item) => {
  return item !== "assignment";
});

console.log(updatedItems);

localStorage.setItem("tasks", JSON.stringify(updatedItems));
