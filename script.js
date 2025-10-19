const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function render() {
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement("li");
        li.classList.add("todo-item");
        if (todo.done) li.classList.add("completed");

        const text = document.createElement("span");
        text.textContent = todo.text;
        text.className = "todo-text";
        text.addEventListener("click", () => toggleDone(index));

        const editBtn = document.createElement("button");
        editBtn.innerHTML = "✏️";
        editBtn.className = "edit-btn";
        editBtn.title = "Edit tugas";
        editBtn.addEventListener("click", e => {
            e.stopPropagation();
            startEdit(index);
        });

        const delBtn = document.createElement("button");
        delBtn.textContent = "🗑️";
        delBtn.className = "delete-btn";
        delBtn.title = "Hapus tugas";
        delBtn.addEventListener("click", e => {
            e.stopPropagation();
            todos.splice(index, 1);
            save();
        });

        const btnGroup = document.createElement("div");
        btnGroup.className = "btn-group";
        btnGroup.append(editBtn, delBtn);

        li.append(text, btnGroup);
        list.appendChild(li);
    });
}

form.addEventListener("submit", e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    todos.push({ text, done: false });
    input.value = "";
    save();
});

function toggleDone(i) {
    todos[i].done = !todos[i].done;
    save();
}

function startEdit(i) {
    const li = list.children[i];
    const oldText = todos[i].text;

    li.innerHTML = "";

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = oldText;
    editInput.className = "edit-input";
    editInput.focus();

    const saveBtn = document.createElement("button");
    saveBtn.textContent = "💾";
    saveBtn.className = "save-btn";
    saveBtn.addEventListener("click", () => finishEdit(i, editInput.value));

    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "❌";
    cancelBtn.className = "cancel-btn";
    cancelBtn.addEventListener("click", render);

    const editGroup = document.createElement("div");
    editGroup.className = "btn-group";
    editGroup.append(saveBtn, cancelBtn);

    li.append(editInput, editGroup);
}

function finishEdit(i, newText) {
    const text = newText.trim();
    if (!text) return;
    todos[i].text = text;
    save();
}

function save() {
    localStorage.setItem("todos", JSON.stringify(todos));
    render();
}

render();
