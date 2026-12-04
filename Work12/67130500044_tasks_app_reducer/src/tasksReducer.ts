import type { TaskItem } from "./taskData";

export type TaskAction =
  | { type: "added"; id: number; text: string }
  | { type: "changed"; task: TaskItem }
  | { type: "deleted"; id: number };

export function tasksReducer(
  tasks: TaskItem[],
  action: TaskAction,
): TaskItem[] {
  switch (action.type) {
    case "added": {
      return [
        ...tasks,
        {
          id: action.id,
          text: action.text,
          done: false,
        },
      ];
    }
    case "changed": {
      return tasks.map((t) => {
        if (t.id === action.task.id) {
          return action.task;
        } else {
          return t;
        }
      });
    }
    case "deleted": {
      return tasks.filter((t) => t.id !== action.id);
    }
    default: {
      throw Error("Unknown action: " + (action as { type: string }).type);
    }
  }
}
