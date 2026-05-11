const todoInput=document.getElementById("todoInput") as HTMLInputElement
const addBtn=document.getElementById("addBtn") as HTMLButtonElement
const ul = document.getElementById("todoList") as HTMLUListElement
const todoDate = document.getElementById("todoDate") as HTMLInputElement;

type Todo = {
  title: string;
  dueDate: string;
  isDone: boolean;
};

const todoItems:Todo[]=JSON.parse(localStorage.getItem("todo") || "[]")

document.addEventListener("DOMContentLoaded",()=>{
  addList(todoItems)
})

function addList(lis: Todo[]) {
  ul.innerHTML = "";

  lis.forEach((list, index) => {
    const li = document.createElement("li");
    li.classList.add("todoLi");

    li.innerHTML = `
      <input type="checkbox" data-index="${index}" ${list.isDone ? "checked" : ""} />

      <span style="text-decoration:${list.isDone ? "line-through" : "none"}">
        ${list.title} - ${list.dueDate}
      </span>

      <button data-index="${index}">Delete</button>
    `;

    ul.appendChild(li);
  });
}


addBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (!todoInput.value || !todoDate.value) return;

  const obj: Todo = {
    title: todoInput.value,
    dueDate: todoDate.value,
    isDone: false
  };

  todoItems.push(obj);

  localStorage.setItem("todo", JSON.stringify(todoItems));

  addList(todoItems);

  todoInput.value = "";
  todoDate.value = "";
});

ul.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;

  // CHECKBOX TOGGLE
  if (target instanceof HTMLInputElement && target.type === "checkbox") {
    const index = Number(target.getAttribute("data-index"));
    const item = todoItems[index];

    if (!item) return;

    item.isDone = target.checked;

    localStorage.setItem("todo", JSON.stringify(todoItems));
    addList(todoItems);
    return;
  }

  // DELETE BUTTON
  if (target instanceof HTMLButtonElement) {
    const index = Number(target.getAttribute("data-index"));

    todoItems.splice(index, 1);

    localStorage.setItem("todo", JSON.stringify(todoItems));
    addList(todoItems);
  }
});

