 const form = document.getElementById('add-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const counter = document.getElementById('task-counter');
const clearCompletedBtn = document.getElementById('clear-completed');
const filterButtons = document.querySelectorAll('.filter-btn');

let tasks = [];
let currentFilter = 'all';
let nextId = 1;

function render() {
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  list.innerHTML = '';

  visibleTasks.forEach((task) => {
    list.appendChild(buildTaskElement(task));
  });

  emptyState.hidden = tasks.length > 0;
  if (tasks.length > 0 && visibleTasks.length === 0) {
    emptyState.hidden = false;
    emptyState.textContent = `No ${currentFilter} tasks.`;
  } else if (tasks.length === 0) {
    emptyState.textContent = 'Nothing here yet — add your first task above.';
  }

  const remaining = tasks.filter((t) => !t.completed).length;
  counter.textContent = `${remaining} task${remaining === 1 ? '' : 's'} left`;
}

function buildTaskElement(task) {
  const li = document.createElement('li');
  li.className = 'task-item' + (task.completed ? ' completed' : '');
  li.dataset.id = task.id;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'task-item__checkbox';
  checkbox.checked = task.completed;
  checkbox.addEventListener('change', () => toggleTask(task.id));

  const span = document.createElement('span');
  span.className = 'task-item__text';
  span.textContent = task.text;

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'task-item__delete';
  deleteBtn.textContent = '✕';
  deleteBtn.setAttribute('aria-label', `Delete "${task.text}"`);
  deleteBtn.addEventListener('click', () => deleteTask(task.id));

  li.append(checkbox, span, deleteBtn);
  return li;
}

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  tasks.push({ id: nextId++, text: trimmed, completed: false });
  render();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  render();
}

function clearCompleted() {
  tasks = tasks.filter((task) => !task.completed);
  render();
}

function setFilter(filter) {
  currentFilter = filter;
  filterButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  render();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  addTask(input.value);
  input.value = '';
  input.focus();
});

clearCompletedBtn.addEventListener('click', clearCompleted);

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

tasks = [
  { id: nextId++, text: 'Learn Flexbox and CSS Grid', completed: true },
  { id: nextId++, text: 'Build the contact form', completed: false },
  { id: nextId++, text: 'Add JavaScript validation', completed: false },
];

render();