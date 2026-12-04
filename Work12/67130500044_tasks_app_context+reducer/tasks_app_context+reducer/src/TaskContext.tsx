import { createContext, useContext, useReducer, type ActionDispatch, type ReactNode } from "react";
import { tasksReducer, type TaskAction } from "./tasksReducer";
import { tasks as initialTasks, type TaskItem } from "./taskData";

export const TasksContext = createContext<TaskItem[] | null>(null);
export const TasksDispatchContext = createContext<ActionDispatch<[TaskAction]> | null>(null);

export function useTasks() {
  const tasks = useContext(TasksContext);
  if (tasks === null) {
    throw new Error("useTasks must be used within a TasksProvider");
  }
  return tasks;
}

export function useTasksDispatch() {
  const dispatch = useContext(TasksDispatchContext);
  if (dispatch === null) {
    throw new Error("useTasksDispatch must be used within a TasksProvider");
  }
  return dispatch;
}

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);

  return (
    <TasksContext value={tasks}>
      <TasksDispatchContext value={dispatch}>{children}</TasksDispatchContext>
    </TasksContext>
  );
}
