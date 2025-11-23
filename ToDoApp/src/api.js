import axios from "axios";

export const fetchTodos = ()=> axios.get("/api/todos");
export const addTodo = (task) => axios.post("/api/todos",{task});
export const modifyTodo = (id, update) =>axios.patch(`/api/todos/${id}`, update);
export const deleteTodo = (id) =>axios.delete(`/api/todos/${id}`)