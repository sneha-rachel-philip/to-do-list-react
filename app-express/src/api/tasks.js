const express = require("express");
const router = express.Router();

// In-memory storage
let tasks = [];

// GET /api/tasks
router.get("/", (req, res) => {
  res.json(tasks);
});

// POST /api/tasks
router.post("/", (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title required" });
  const newTask = { id: Date.now(), title };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

//DELETE /api/tasks/:id
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const taskIndex = tasks.findIndex((task) => task.id == id);
  if (taskIndex === -1) return res.status(404).json({ error: "Task not found" });
  tasks.splice(taskIndex, 1);
  res.status(204).end();
});


// PATCH /api/tasks/:id
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const { title } = req.body;
  const task = tasks.find((task) => task.id == id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  if (title) task.title = title;
  res.json(task);
});

module.exports = router;
