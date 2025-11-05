
import Todo from './todo.js';
import { saveTodos, loadTodos } from './storage.js';
import { generateId, delay } from './utils.js';


export class UI {
  constructor({ formSelector = '#todo-form', inputSelector = '#todo-input', listSelector = '#todo-list' } = {}) {

    this.form = document.querySelector(formSelector);
    this.input = document.querySelector(inputSelector);
    this.list = document.querySelector(listSelector);
    this.totalCountEl = document.getElementById('total-count');
    this.completedCountEl = document.getElementById('completed-count');

    this.todos = new Map();

    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleListClick = this.handleListClick.bind(this);

    this.form.addEventListener('submit', this.handleSubmit);
    this.list.addEventListener('click', this.handleListClick);
  }

  async init() {
    const saved = loadTodos();

    for (const obj of saved) {
      const t = new Todo(obj);
      this.todos.set(t.id, t);
    }

    await delay(0);
    this.render();
  }

  addTodo(text = '') {
    if (!text.trim()) return;
    const t = new Todo({ id: generateId('todo'), text: text.trim() });
    this.todos.set(t.id, t);
    this._commit();
    this.render();
  }

  deleteTodo(id) {
    this.todos.delete(id);
    this._commit();
    this.render();
  }

  toggleTodo(id) {
    const t = this.todos.get(id);
    if (t) t.toggle();
    this._commit();
    this.render();
  }

  _commit() {

    const arr = [...this.todos.values()].map(t => t.toJSON());
    saveTodos(arr);
  }

  render() {

    this.list.innerHTML = '';

    for (const todo of this.todos.values()) {
      const li = document.createElement('li');
      li.className = 'todo-item';
      li.dataset.id = todo.id;

      li.innerHTML = `
        <div class="todo-left">
          <button class="small-btn toggle-btn" aria-label="Toggle">${todo.completed ? '✅' : '⬜'}</button>
          <div class="todo-text ${todo.completed ? 'completed' : ''}">${escapeHtml(todo.text)}</div>
        </div>
        <div>
          <button class="small-btn delete-btn" aria-label="Delete">🗑️</button>
        </div>
      `;

      this.list.appendChild(li);
    }

    const values = [...this.todos.values()];
    const total = values.length;
    const completed = values.filter(t => t.completed).length;

    this.totalCountEl.textContent = `Total: ${total}`;
    this.completedCountEl.textContent = `Completed: ${completed}`;
  }

  handleSubmit(evt) {
    evt.preventDefault();
    const val = this.input.value;
    this.addTodo(val);
    this.input.value = '';
    this.input.focus();
  }

  handleListClick(evt) {
    const target = evt.target;
    const li = target.closest('.todo-item');
    if (!li) return;
    const id = li.dataset.id;

    if (target.classList.contains('delete-btn')) {
      this.deleteTodo(id);
    } else if (target.classList.contains('toggle-btn')) {
      this.toggleTodo(id);
    }
  }
}

function escapeHtml(text = '') {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return String(text).replace(/[&<>"']/g, m => map[m]);
}
