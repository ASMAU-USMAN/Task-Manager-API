const taskService = require('../services/taskService');

function getTasks(req, res) {
    const { priority, completed } = req.query;
    res.json(taskService.getAllTasks({ priority, completed }));
}

function getTask(req, res) {
    const taskId = parseInt(req.params.id);
    const task = taskService.getTaskById(taskId);
    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }
    res.json(task);
}

function createTask(req, res) {
    const { title, completed, priority } = req.body;

    if (!title || !priority) {
        return res.status(400).json({ error: 'Invalid task data' });
    }
    if (completed !== undefined && typeof completed !== 'boolean') {
        return res.status(400).json({ error: 'completed must be a boolean if provided' });
    }

    const newTask = taskService.createTask({ title, completed, priority });
    res.status(201).json(newTask);
}

function updateTask(req, res) {
    const taskId = parseInt(req.params.id);
    const { title, completed, priority } = req.body;

    if (completed !== undefined && typeof completed !== 'boolean') {
        return res.status(400).json({ error: 'completed must be a boolean' });
    }

    const updated = taskService.updateTask(taskId, { title, completed, priority });
    if (!updated) {
        return res.status(404).json({ error: 'Task not found' });
    }
    res.json(updated);
}

function deleteTask(req, res) {
    const taskId = parseInt(req.params.id);
    const success = taskService.deleteTask(taskId);
    if (!success) {
        return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ message: `Task ${taskId} deleted` });
}

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };