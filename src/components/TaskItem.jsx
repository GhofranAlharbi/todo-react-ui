export default function TaskItem({ task, onToggle, onDelete }) {//عرض بيانات التاسك+تغيير الحاله+الحذف
  return (
    <li
      style={{
        border: "1px solid #ddd",
        padding: 12,
        borderRadius: 12,
        display: "grid",
        gap: 6,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <b
          onClick={() => onToggle(task.id)}
          style={{
            cursor: "pointer",
            textDecoration: task.completed ? "line-through" : "none",
          }}
        >
          {task.title}
        </b>
        <span>{task.completed ? "✅" : "⬜"}</span>
      </div>

      {task.description && <div style={{ color: "#555" }}>{task.description}</div>}

      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => onToggle(task.id)}>Done</button>
        <button onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </li>
  );
}
