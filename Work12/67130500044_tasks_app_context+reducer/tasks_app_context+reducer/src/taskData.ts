export interface TaskItem {
  id: number;
  text: string;
  done: boolean;
}

export const tasks: TaskItem[] = [
  { id: 1, text: "Philosopher’s Path", done: true },
  { id: 2, text: "Visit the temple", done: false },
  { id: 3, text: "Drink matcha", done: false },
];
