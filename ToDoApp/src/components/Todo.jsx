import React, { useState,useEffect } from "react";
import "./Todo.css";
import { addTodo } from "../api";
import Todolist from "./Todolist";
import { logoutUser } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

// import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined';

const Todo = () => {
  const [text, setText] = useState("");
   const [username, setUsername] = useState("");
  
  useEffect(() => {
    const user = localStorage.getItem("loggedInUser");
    setUsername(user);
  }, []);


  const navigate = useNavigate();
  const handleLogout = () => {
    logoutUser(); // remove token
    navigate("/", { replace: true }); // redirect to login
  };

  const handleAdd = async () => {
    if (!text.trim())
      toast.error("Please Add a task!", {
        position: "top-right",
      });
    try {
      await addTodo(text);
      window.dispatchEvent(new CustomEvent("todo:changed"));
      setText("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="Cont">
       <h2 className="text-2xl font-bold mb-4 text-center">
        Welcome, {username} 👋Set Yor Tasks!
      </h2>
        <div className="Todo">
          <input
            type="text"
            placeholder="Write Your new Task!"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
            }}
            className="input"
          />
          <button className="btn btn-secondary" onClick={handleAdd}>
            Add
          </button>
        </div>
        <Todolist />
        <div className="w-full flex justify-center items-center">
          <button onClick={handleLogout} className="btn btn-secondary btn-sm">
            Logout
          </button>
        </div>
        <ToastContainer />
      </div>
    </div>
  );
};

export default Todo;
