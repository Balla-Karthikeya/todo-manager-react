function TaskStats({ todos }) {
  const completed = todos.filter(
    (todo) => todo.completed
  ).length;

  return (
    <div className="stats">
      <p>Total: {todos.length}</p>
      <p>Completed: {completed}</p>
      <p>Pending: {todos.length - completed}</p>
    </div>
  );
}

export default TaskStats; 