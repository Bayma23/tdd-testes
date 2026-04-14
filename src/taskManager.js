let _nextId = 1;

export function resetId() {
  _nextId = 1;
}
export function validateTitle(title) {
    if (typeof title !== 'string') return false;
    return title.trim().length >= 3; 

  }
  export function createTask(title) {
    return {
      id: _nextId++,
      title: title.trim(),
      completed: false,
    };
  }