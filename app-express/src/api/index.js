const express = require("express");
const tasksRoutes = require("./tasks.js");
const router = express.Router();

router.get("/ping", (req, res) => {
  res.send("pong")
})
router.use('/tasks', tasksRoutes);


module.exports = router;
