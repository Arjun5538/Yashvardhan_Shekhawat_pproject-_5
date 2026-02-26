import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, toggleStatus, deleteTask } from "./todosSlice";

export function Todos() {
  const dispatch = useDispatch();
  const todos = useSelector(state => state.todos.list);
  const [task, setTask] = useState("");

  const handleAdd = () => {
    if (task.trim() === "") return;
    dispatch(addTask(task));
    setTask("");
  };

  return (
    <div>
      <h2>Todo List</h2>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>
              {todo.completed ? <s>{todo.title}</s> : todo.title}
            </span>

            <button onClick={() => dispatch(toggleStatus(todo.id))}>
              {todo.completed ? "Undo" : "Done"}
            </button>

            <button onClick={() => dispatch(deleteTask(todo.id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
