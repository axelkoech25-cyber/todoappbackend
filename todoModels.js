const db = require("../config/db");

exports.getAllTodos = () => {
  return db.promise().query("SELECT * FROM todos ORDER BY created_at DESC");
};

exports.createTodo = (text) => {
  return db.promise().query(
    "INSERT INTO todos (text) VALUES (?)",
    [text]
  );
};

exports.updateTodo = (id, data) => {
  return db.promise().query(
    "UPDATE todos SET ? WHERE id = ?",
    [data, id]
  );
};

exports.deleteTodo = (id) => {
  return db.promise().query(
    "DELETE FROM todos WHERE id = ?",
    [id]
  );
};
