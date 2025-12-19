const Todo = require("../models/todoModel");

exports.getTodos = async (req, res) => {
  const [rows] = await Todo.getAllTodos();
  res.json(rows);
};

exports.addTodo = async (req, res) => {
  const { text } = req.body;
  const [result] = await Todo.createTodo(text);
  res.json({
    id: result.insertId,
    text,
    completed: false
  });
};

exports.updateTodo = async (req, res) => {
  await Todo.updateTodo(req.params.id, req.body);
  res.json({ message: "Todo updated" });
};

exports.deleteTodo = async (req, res) => {
  await Todo.deleteTodo(req.params.id);
  res.json({ message: "Todo deleted" });
};

exports.healthCheck = (req, res) => {
  res.json({ status: "ok" });
};
