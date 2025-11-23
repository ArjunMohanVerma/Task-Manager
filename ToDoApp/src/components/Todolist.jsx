import React, { useEffect, useState } from "react";
import { fetchTodos } from "../api";
import ToDoItem from "./ToDoItem";
import './Todolist.css';

const Todolist = () => {
  const [todos, setTodos] = useState([]);

  const loadTodos = async () => {
    try {
      const resp = await fetchTodos();
      setTodos(resp.data);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    loadTodos();
    const reload = () => loadTodos();
    window.addEventListener("todo:changed", reload);

    return () => window.removeEventListener("todo:changed", reload);
  }, []);

  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p>No todos found!</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <ToDoItem key={todo._id} todo={todo} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default Todolist;
