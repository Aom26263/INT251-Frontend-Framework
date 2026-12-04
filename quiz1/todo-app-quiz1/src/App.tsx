import { useState } from "react";
import { initialTasks } from "./Data.ts";
import type { task } from "./type.ts";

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
        {toggle.map((p) => (
          <li
            className={p.status}
            key={p.id}
            onClick={() => toggleTask(p.id)}
            onDoubleClick={() => deleteTask(p.id)}
          >
            {p.task}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
