// Select Dom Elements
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

//  Try to load saved todos from localStorage( if any)
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

// Save todos to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Create a Dom node for a todo
function createTodoNode(todo, index) {
    const li = document.createElement('li');

    // Checkbox
    const checkBox = document.createElement('input');
    checkBox.type = 'checkbox';
    checkBox.checked = todo.completed;
    checkBox.addEventListener("change", ()=>{
        todo.completed = checkBox.checked;

    //    TODO : Visual feedback: strike-throgh When completed
    textSpan.style.textDecoration = todo.completed? 'line-through':"";
        saveTodos();
    })

    // Todo text
    const textSpan = document.createElement('span');
    textSpan.textContent = todo.text;
    textSpan.style.margin = '0 8px';

    if (todo.completed) {
        textSpan.style.textDecoration = 'line-through';
    }

    // Toggle completion
    checkBox.addEventListener('change', () => {
        todo.completed = checkBox.checked;

        textSpan.style.textDecoration =
            todo.completed ? 'line-through' : 'none';

        saveTodos();
    });

    // Edit on double-click
    textSpan.addEventListener('dblclick', () => {
        const newText = prompt('Edit todo', todo.text);

        if (newText !== null && newText.trim() !== '') {
            todo.text = newText.trim();
            textSpan.textContent = todo.text;
            saveTodos();
        }
    });

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';

    delBtn.addEventListener('click', () => {
        todos.splice(index, 1);
        render();
        saveTodos();
    });

    li.appendChild(checkBox);
    li.appendChild(textSpan);
    li.appendChild(delBtn);

    return li;
}

// Render all todos
function render() {
    list.innerHTML = '';

    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node);
    });
}

// Add new todo
function addTodo() {
    const text = input.value.trim();

    if (!text) {
        return;
    }

    todos.push({
        text: text,
        completed: false
    });

    input.value = '';
    render();
    saveTodos();
}

// Add button click event
addBtn.addEventListener('click', addTodo);

// Allow Enter key to add todo
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// Initial render
render();
