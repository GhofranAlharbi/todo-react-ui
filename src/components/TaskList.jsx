import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onDelete }) {
  // لو لسه ما جت البيانات
  if (!Array.isArray(tasks)) {
    return <p className="empty">Loading...</p>;
  }

  // لو ما فيه مهام
  if (tasks.length === 0) {
    return <p className="empty">No tasks yet.</p>;
  }

  return (
    <ul className="list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

