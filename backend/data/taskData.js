let tasks = [
    { id: 1, title: 'Task 1', completed: false, priority: 'high' },
    { id: 2, title: 'Task 2', completed: true, priority: 'medium' },
    { id: 3, title: 'Task 3', completed: false, priority: 'low' },
    { id: 4, title: 'Task 4', completed: true, priority: 'high' }
];

// tracks next id so we never reuse/duplicate one after a delete
let nextId = 5;
function getNextId() {
    return nextId++;
}

module.exports = { tasks, getNextId };