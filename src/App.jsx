import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import { getTasks, createTask, toggleTask, removeTask } from "./services/api";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [msg, setMsg] = useState("");

  const refresh = async () => {
    const data = await getTasks();
    setTasks(data);//تنادي المهام منapi.jsمن السبرفر
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleAdd = async (title, description) => {
    setMsg("");
    const data = await createTask(title, description);

    
    if (data?.error) {
      setMsg(data.error);
      return;
    }

    setMsg("Task added ✅");
    refresh();
  };

  const handleToggle = async (id) => {
    await toggleTask(id);
    refresh();
  };

  const handleDelete = async (id) => {
    setMsg("");
    const data = await removeTask(id);

    
    if (data?.deletedTask?.title) {
      setMsg(`Deleted: ${data.deletedTask.title} ✅`);
    } else {
      setMsg("Task deleted ✅");
    }

    refresh();
  };

  return (
    <div style={{ maxWidth: 520, margin: "40px auto", fontFamily: "Arial" }}>
      <h2>To-Do List</h2>

      <AddTask onAdd={handleAdd} />

      {msg && <p style={{ marginTop: 12 }}>{msg}</p>}

      <hr style={{ margin: "20px 0" }} />

      <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}
