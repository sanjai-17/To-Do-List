const apiUrl = "/api/todos";
const form = document.getElementById("todo-form");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
const list = document.getElementById("todo-list");
const submitBtn = form.querySelector("button");

let editingId = null;

function loadTodos() {
  fetch(apiUrl)
    .then(res => res.json())
    .then(todos => {
      list.innerHTML = "";
      todos.forEach(addTodoToPage);
    });
}

function addTodoToPage(todo) {
  const li = document.createElement("li");
  if (todo.completed) {
    li.classList.add("done");
  }

  const text = document.createElement("span");
  text.textContent = todo.title + (todo.description ? " - " + todo.description : "");

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.onclick = function () {
    markDone(todo.id);
  };

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.onclick = function () {
    startEdit(todo);
  };

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = function () {
    deleteTodo(todo.id);
  };

  li.appendChild(text);
  li.appendChild(doneBtn);
  li.appendChild(editBtn);
  li.appendChild(delBtn);
  list.appendChild(li);
}

function startEdit(todo) {
  editingId = todo.id;
  titleInput.value = todo.title;
  descInput.value = todo.description;
  submitBtn.textContent = "Update";
}

form.onsubmit = function (e) {
  e.preventDefault();

  const todoData = {
    title: titleInput.value,
    description: descInput.value
  };

  if (editingId) {
    fetch(apiUrl + "/" + editingId, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todoData)
    }).then(() => {
      resetForm();
      loadTodos();
    });
  } else {
    fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todoData)
    }).then(() => {
      resetForm();
      loadTodos();
    });
  }
};

function resetForm() {
  titleInput.value = "";
  descInput.value = "";
  submitBtn.textContent = "Add";
  editingId = null;
}

function markDone(id) {
  fetch(apiUrl + "/" + id + "/toggle", { method: "PATCH" })
    .then(loadTodos);
}

function deleteTodo(id) {
  fetch(apiUrl + "/" + id, { method: "DELETE" })
    .then(loadTodos);
}

loadTodos();