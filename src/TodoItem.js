
// src/TodoItem.js
import React from "react";

function TodoItem({ task, index, deleteTask, moveTaskUp, moveTaskDown }) {
  return (
    <li>
      <span className="text">{task}</span>
      <button
        className="delete-button"
        onClick={() => deleteTask(index)}
      >
        Delete
      </button>
      <button
        className="move-button"
        onClick={() => moveTaskUp(index)}
        disabled={index === 0} // disable if it's already first
      >
        ↑
      </button>
      <button
        className="move-button"
        onClick={() => moveTaskDown(index)}
        disabled={index === task.length - 1} // fix handled in parent
      >
        ↓
      </button>
    </li>
  );
}

export default TodoItem;