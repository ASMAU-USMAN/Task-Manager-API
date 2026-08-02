const { tasks, getNextId } = require('../data/taskData');

function getAllTasks(filters = {}) {
    let result = tasks;

    if (filters.priority) {
        result = result.filter(t => t.priority === filters.priority);
    }

    if (filters.completed !== undefined) {
        const completedBool = filters.completed === 'true';
        result = result.filter(t => t.completed === completedBool);
    }

    return result;
}



function getTaskById(taskId) {
    return tasks.find(t => t.id === taskId);
}

function createTask({ title, completed, priority }) {
    const newTask = {
        id: getNextId(),
        title,
        completed: completed ?? false,
        priority
    };
    tasks.push(newTask);
    return newTask;
}

function updateTask(taskId, updates) {
    const task = getTaskById(taskId);
    if (!task) return null;

    if (updates.title !== undefined) task.title = updates.title;
    if (updates.completed !== undefined) task.completed = updates.completed;
    if (updates.priority !== undefined) task.priority = updates.priority;

    return task;
}

function deleteTask(taskId) {
    const index = tasks.findIndex(t => t.id === taskId);
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };