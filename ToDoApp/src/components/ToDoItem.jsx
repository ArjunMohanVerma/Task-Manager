import React, { useState } from "react";
import { modifyTodo, deleteTodo } from "../api";
import './Todoitem.css'

const TodoItem = ({ todo }) => {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.task);

  // Toggle completed
  const handleToggle = async () => {
    await modifyTodo(todo._id, { completed: !todo.completed });
    window.dispatchEvent(new CustomEvent("todo:changed"));
  };

  // Save edited task
  const handleSave = async () => {
    if (!text.trim()) return;
    await modifyTodo(todo._id, { task: text });
    setEditing(false);
    window.dispatchEvent(new CustomEvent("todo:changed"));
  };

  // Delete task
  const handleDelete = async () => {
    await deleteTodo(todo._id);
    window.dispatchEvent(new CustomEvent("todo:changed"));
  };

  return (
    <li className="todo-item">
      {!editing ? (
        <>
          <span
            onClick={handleToggle}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              cursor: "pointer",
            }}
          >
            {todo.task}
          </span>

          <button onClick={() => setEditing(true)} className="btn btn-primary btn-sm">
            Edit
          </button>

          <button onClick={handleDelete} className="btn btn-danger btn-sm">
            Delete
          </button>
        </>
      ) : (
        <>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="input"
          />
          <button onClick={handleSave} className="btn btn-success btn-sm">
            Save
          </button>
          <button onClick={() => setEditing(false)} className="btn btn-secondary btn-sm">
            Cancel
          </button>
        </>
      )}
    </li>
  );
};

export default TodoItem;





// import React from "react";

// const TodoItem = ({ todo }) => {
//   return (
//     <li>
//       {todo.task}
//     </li>
//   );
// };

// export default TodoItem;





// import React, { useState } from "react";
// import { updateTodo, deleteTodo } from "../api";

// export default function TodoItem({ todo, onChanged }) {
//   const [editing, setEditing] = useState(false);
//   const [text, setText] = useState(todo.text || todo.task || "");
//   const [loading, setLoading] = useState(false);
//   const [err, setErr] = useState(null);

//   // toggle completed
//   const toggle = async () => {
//     setLoading(true);
//     setErr(null);
//     try {
//       await updateTodo(todo._id, { completed: !todo.completed });
//       onChanged();
//     } catch (error) {
//       setErr(error?.response?.data?.message || error.message || "Update failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const saveEdit = async () => {
//     const trimmed = text.trim();
//     if (!trimmed) return; // skip empty
//     setLoading(true);
//     setErr(null);
//     try {
//       await updateTodo(todo._id, { text: trimmed });
//       setEditing(false);
//       onChanged();
//     } catch (error) {
//       setErr(error?.response?.data?.message || error.message || "Save failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async () => {
//     if (!confirm("Delete this todo?")) return;
//     setLoading(true);
//     setErr(null);
//     try {
//       await deleteTodo(todo._id);
//       onChanged();
//     } catch (error) {
//       setErr(error?.response?.data?.message || error.message || "Delete failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
//       <div className="left">
//         <input
//           type="checkbox"
//           checked={todo.completed}
//           onChange={toggle}
//           disabled={loading}
//         />
//         {editing ? (
//           <input
//             className="edit-input"
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             disabled={loading}
//           />
//         ) : (
//           <span className="text">{todo.text || todo.task}</span>
//         )}
//       </div>

//       <div className="actions">
//         {editing ? (
//           <>
//             <button onClick={saveEdit} disabled={loading}>Save</button>
//             <button onClick={() => { setEditing(false); setText(todo.text || todo.task); }} disabled={loading}>Cancel</button>
//           </>
//         ) : (
//           <>
//             <button onClick={() => setEditing(true)} disabled={loading}>Edit</button>
//             <button onClick={handleDelete} disabled={loading}>Delete</button>
//           </>
//         )}
//       </div>

//       {err && <div className="error">{err}</div>}
//     </li>
//   );
// }
