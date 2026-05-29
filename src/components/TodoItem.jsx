import { useState } from "react";
import { FaTrash, FaEdit, FaCheck } from "react-icons/fa";

function TodoItem({
  todo,
  deleteTodo,
  toggleTodo,
  editTodo,
}) {
  const [editing, setEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const saveEdit = () => {
    editTodo(todo.id, newText);
    setEditing(false);
  };

  return (
    <div className="todo-card">
      {editing ? (
        <input
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <span className={todo.completed ? "completed" : ""}>
          {todo.text}
        </span>
      )}

      <div className="actions">
        <button onClick={() => toggleTodo(todo.id)}>
          <FaCheck />
        </button>

        {editing ? (
          <button onClick={saveEdit}>Save</button>
        ) : (
          <button onClick={() => setEditing(true)}>
            <FaEdit />
          </button>
        )}

        <button onClick={() => deleteTodo(todo.id)}>
          <FaTrash />
        </button>
      </div>
    </div>
  );
}

export default TodoItem;