"use strict";
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const ul = document.getElementById("todoList");
const todoItems = JSON.parse(localStorage.getItem("todo") || "[]");
document.addEventListener("DOMContentLoaded", () => {
    addList(todoItems);
});
function addList(lis) {
    ul.innerHTML = "";
    lis.forEach((list, index) => {
        const li = document.createElement("li");
        li.classList.add("todoLi");
        li.innerText = list.title;
        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("deleteBtn");
        deleteBtn.innerText = "Delete";
        deleteBtn.setAttribute("data-index", index.toString());
        li.append(deleteBtn);
        ul.append(li);
    });
}
addBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const obj = {
        title: todoInput.value,
        isDone: false
    };
    todoItems.push(obj);
    localStorage.setItem("todo", JSON.stringify(todoItems));
    addList(todoItems);
    todoInput.value = "";
});
ul.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li)
        return;
    const button = e.target;
    const index = Number(button.getAttribute("data-index"));
    todoItems.splice(index, 1);
    localStorage.setItem("todo", JSON.stringify(todoItems));
    addList(todoItems);
});
//# sourceMappingURL=index.js.map