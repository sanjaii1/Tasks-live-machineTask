const Task = require("../models/Task");

exports.getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find({ user: req.user.id });
        res.json(tasks);
    } catch (error) {
        next(error);
    }
}

exports.createTask = async (req, res, next) => {
    const { title, description } = req.body;
    if (!req.body.title || req.body.title.trim() === "") {
        res.status(400);
        return next(new Error("Task title required"));
    }
    try {
        const task = new Task({
            title,
            description,
            user: req.user.id
        });
        await task.save();
        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
}

exports.updateTask = async (req, res, next) => {
    try {
        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            req.body,
            { new: true }
        );
        if (!task) {
            res.status(404);
            return next(new Error("Task not found"));
        }
        res.json(task);
    } catch (error) {
        next(error);
    }
}

exports.deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
        if (!task) {
            res.status(404);
            return next(new Error("Task not found"));
        }
        res.json({ message: "Deleted" });
    } catch (err) {
        next(err);
    }
};
