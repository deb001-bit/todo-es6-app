
export default class Todo {
  constructor({ id = null, text = '', completed = false } = {}) {
    this.id = id || `t-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    this.text = text;
    this.completed = completed;
  }

  toggle() {
    this.completed = !this.completed;
    return this.completed;
  }

  toJSON() {
    return { id: this.id, text: this.text, completed: this.completed };
  }
}
