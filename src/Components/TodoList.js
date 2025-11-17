// components/TodoList.js
import React, { useState, useEffect } from "react";
import { Button, Form } from "react-bootstrap";
import "./TodoList.css";

export default function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [newText, setNewText] = useState("");

  // Load saved tasks
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const handleEdit = (index, text) => {
    setEditIndex(index);
    setNewText(text);
  };

  const handleSave = (index) => {
    const newTasks = [...tasks];
    newTasks[index].text = newText;
    setTasks(newTasks);
    setEditIndex(null);
  };

  return (
    <div className="todo-container">
      <h2 className="title">To-Do List</h2>

      <div className="input-row">
        <Form.Control
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <Button onClick={addTask}>Add</Button>
      </div>

      {tasks.length === 0 ? (
        <p className="no-task">No tasks yet. Start adding!</p>
      ) : (
        <ul className="todo-list">
          {tasks.map((task, index) => (
            <li key={index} className={`todo-item ${task.completed ? "completed" : ""}`}>
              {editIndex === index ? (
                <Form.Control
                  type="text"
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                />
              ) : (
                <span className="task-text" onClick={() => toggleComplete(index)}>
                  {task.text}
                </span>
              )}

              <div className="button-group">
                {editIndex === index ? (
                  <Button size="sm" variant="success" onClick={() => handleSave(index)}>
                    Save
                  </Button>
                ) : (
                  <Button size="sm" variant="warning" onClick={() => handleEdit(index, task.text)}>
                    Edit
                  </Button>
                )}

                <Button size="sm" variant="danger" onClick={() => deleteTask(index)}>
                  Delete
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
