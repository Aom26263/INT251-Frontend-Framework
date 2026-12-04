import { useState } from "react";
const initialTasks = [
  { id: 1, task: "เรียน React", status: "incompleted" },
  { id: 2, task: "ทำโปรเจกต์ Todo App", status: "incompleted" },
  { id: 3, task: "อ่านหนังสือ TypeScript", status: "incompleted" },
  { id: 4, task: "ทบทวน JavaScript", status: "completed" },
  { id: 5, task: "ตั้งค่า ESLint และ Prettier", status: "completed" },
];

interface task {
  id: number;
  task: string;
  status: string;
}

function App() {
  const [toggle, setToggle] = useState<task[]>(initialTasks);
  function toggleTask(id: number) {
    setToggle((p) =>
      p.map((task) =>
        task.id === id
          ? {
              ...task,
              status:
                task.status === "incompleted" ? "completed" : "incompleted",
            }
          : task,
      ),
    );
  }
  function deleteTask(id: number) {
    setToggle((p) => p.filter((task) => task.id !== id));
  }
  return (
    <div className="todo-app">
      <h1>Todo List</h1>
      <button className="add-btn" disabled>
        เพิ่มรายการ
      </button>
      <ul className="task-list">
        {toggle.map((task) => (
          <li
            className={task.status}
            key={task.id}
            onClick={() => toggleTask(task.id)}
            onDoubleClick={() => deleteTask(task.id)}
          >
            {task.task}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
