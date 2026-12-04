// import { useState } from "react";
import { useReducer } from "react";
import AddTask from "./AddTask";
import TaskList from "./TaskList";
import type { TaskItem } from "./taskData";
import { tasks as initialTasks } from "./taskData";
import {tasksReducer} from "./tasksReducer"

export default function App() {
  // const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks)

  function handleAddTask(text: string) {
    // setTasks((prev) => [...prev, { id: Date.now(), text, done: false }]);
    let lastId = Math.max(...tasks.map((item) => item.id));
    dispatch({
      type: "added",
      id: ++lastId,
      text: text,
    });
  }

  function handleChangeTask(task: TaskItem) {
    // setTasks((prev) => prev.map((t) => (t.id === task.id ? task : t)));
    dispatch({
      type: "changed",
      task: task,
    });
  }

  function handleDeleteTask(taskId: number) {
    // setTasks((prev) => prev.filter((t) => t.id !== taskId));
    dispatch({
      type: "deleted",
      id: taskId,
    });
  }

  return (
    <>
      <h1>Day off in Kyoto (Reducer)</h1>
      <AddTask onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        onChangeTask={handleChangeTask}
        onDeleteTask={handleDeleteTask}
      />
    </>
  );
}
