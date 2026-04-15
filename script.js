const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const emptyLabel = document.getElementById('empty-label');

let todos = [];

function renderTodos() {
  todoList.innerHTML = '';

  if (todos.length === 0) {
    emptyLabel.style.display = 'block';
    return;
  }

  emptyLabel.style.display = 'none';

  todos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = 'todo-item';
    item.dataset.id = todo.id;

    const taskText = document.createElement('p');
    taskText.className = 'task-text';
    taskText.textContent = todo.text;

    const actions = document.createElement('div');
    actions.className = 'todo-actions';

    const editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.className = 'edit';
    editButton.textContent = 'Edit';
    editButton.addEventListener('click', () => startEditing(todo.id, taskText, editButton));

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => deleteTodo(todo.id));

    actions.append(editButton, deleteButton);
    item.append(taskText, actions);
    todoList.appendChild(item);
  });
}

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  todos.push({
    id: Date.now().toString(),
    text: trimmed,
  });

  todoInput.value = '';
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  renderTodos();
}

function startEditing(id, taskTextElement, editButton) {
  const todo = todos.find((item) => item.id === id);
  if (!todo) return;

  const input = document.createElement('input');
  input.type = 'text';
  input.value = todo.text;
  input.className = 'task-text editing';
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      finishEditing(id, input);
    }
    if (event.key === 'Escape') {
      renderTodos();
    }
  });

  taskTextElement.replaceWith(input);
  input.focus();

  const saveButton = document.createElement('button');
  saveButton.type = 'button';
  saveButton.className = 'save';
  saveButton.textContent = 'Save';
  saveButton.addEventListener('click', () => finishEditing(id, input));

  editButton.replaceWith(saveButton);
}

function finishEditing(id, inputElement) {
  const trimmed = inputElement.value.trim();
  if (!trimmed) {
    deleteTodo(id);
    return;
  }

  todos = todos.map((todo) => (todo.id === id ? { ...todo, text: trimmed } : todo));
  renderTodos();
}

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  addTodo(todoInput.value);
});

renderTodos();
