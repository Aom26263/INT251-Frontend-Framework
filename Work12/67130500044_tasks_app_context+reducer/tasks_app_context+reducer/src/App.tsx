import AddTask from "./AddTask";
import TaskList from "./TaskList";
import { TasksProvider } from "./TaskContext";

export default function App() {
  return (
    <TasksProvider>
        <h1>Day off in Kyoto (Reducer)</h1>
        <AddTask />
        <TaskList />
    </TasksProvider>
  );
}
