import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import SearchBar from "./components/SearchBar";
import FilterButtons from "./components/FilterButtons";
import TaskStats from "./components/TaskStats";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    setTodos([
      ...todos,
      {
        id: Date.now(),
        text,
        completed: false,
      },
    ]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const editTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.text
      .toLowerCase()
      .includes(search.toLowerCase());

    if (filter === "completed") {
      return matchesSearch && todo.completed;
    }

    if (filter === "pending") {
      return matchesSearch && !todo.completed;
    }

    return matchesSearch;
  });

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="container">
        <div className="header">
          <h1>Todo Manager</h1>

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        <SearchBar search={search} setSearch={setSearch} />

        <TodoForm addTodo={addTodo} />

        <FilterButtons filter={filter} setFilter={setFilter} />

        <div className="todo-list">
          {filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              deleteTodo={deleteTodo}
              toggleTodo={toggleTodo}
              editTodo={editTodo}
            />
          ))}
        </div>

        <TaskStats todos={todos} />

        <footer className="footer">
          <p>© 2026 Todo Manager | Built with React ⚛️</p>
          <p>Designed by Karthikeya</p>
        </footer>
      </div>
    </div>
  );
}

export default App;