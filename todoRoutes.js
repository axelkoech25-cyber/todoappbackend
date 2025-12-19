const express = require("express");
const router = express.Router();
const controller = require("../controllers/todocontroller");

router.get("/todos", controller.getTodos);
router.post("/todos", controller.addTodo);
router.put("/todos/:id", controller.updateTodo);
router.delete("/todos/:id", controller.deleteTodo);
router.get("/health", controller.healthCheck);

module.exports = router;
