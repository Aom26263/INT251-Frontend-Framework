import Task from "./Task";
import type { TaskItem } from "./taskData";

export default function TaskList({
  tasks,
  onChangeTask,
  onDeleteTask,
}: {
  tasks: TaskItem[];
  onChangeTask: (task: TaskItem) => void;
  onDeleteTask: (taskId: number) => void;
}) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <Task task={task} onChange={onChangeTask} onDelete={onDeleteTask} />
        </li>
      ))}
    </ul>
  );
}
