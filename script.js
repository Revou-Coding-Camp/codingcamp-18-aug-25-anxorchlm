const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const statusInput = document.getElementById("statusInput");
const todoList = document.getElementById("todoList");
const filterInput = document.getElementById("filterInput");
const errorMsg = document.getElementById("errorMsg");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Render ulang list
function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>
        <strong>${todo.task}</strong> - ${todo.date} 
        <em class="status-${todo.status}">[${todo.status}]</em>
      </span>
      <button onclick="deleteTodo(${index})">Hapus</button>
    `;

    todoList.appendChild(li);
  });
}

// Tambah todo
todoForm.addEventListener("submit", function (e) {
  e.preventDefault();
  errorMsg.textContent = "";

  const task = taskInput.value.trim();
  const date = dateInput.value;
  const status = statusInput.value;

  if (!task || !date) {
    errorMsg.textContent = "Tugas dan tanggal harus diisi!";
    return;
  }

  todos.push({ task, date, status });
  localStorage.setItem("todos", JSON.stringify(todos));

  taskInput.value = "";
  dateInput.value = "";
  statusInput.value = "pending";

  renderTodos();
});

// Hapus todo
function deleteTodo(index) {
  todos.splice(index, 1);
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

// Filter todo
filterInput.addEventListener("keyup", function () {
  const keyword = filterInput.value.toLowerCase();
  const items = todoList.getElementsByTagName("li");

  Array.from(items).forEach(item => {
    const text = item.textContent.toLowerCase();
    if (text.includes(keyword)) {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  });
});

// Render awal
renderTodos();