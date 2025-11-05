
const STORAGE_KEY = 'es6_todos_v1';


export const saveTodos = todos => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};


export const loadTodos = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
};

export const clearTodos = () => {
  localStorage.removeItem(STORAGE_KEY);
};
