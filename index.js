const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-todo-btn");
const todoList = document.getElementById("todo-list");
const result = document.getElementById("result");

addBtn.addEventListener("click", () => {
    const todoText = input.value.trim();

    if (todoText === "") {
        result.textContent = "Please enter a todo!";
        result.style.color = "red";
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = todoText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
        li.remove();
        result.textContent = "";
    });

    li.appendChild(span);       
    li.appendChild(deleteBtn); 
    todoList.appendChild(li);

    result.textContent = "Todo added!";
    if(todoText=="")
        remove.textContent;
    result.style.color = "green";
    input.value = "";
});
 