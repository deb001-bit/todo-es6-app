
export const generateId = (prefix = 'todo') => {

  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
};

export const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
