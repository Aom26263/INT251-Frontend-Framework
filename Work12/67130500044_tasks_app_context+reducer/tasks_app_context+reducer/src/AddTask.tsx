import { useState } from "react";
import { useTasks, useTasksDispatch } from "./TaskContext";

export default function AddTask() {
  const [text, setText] = useState("");
  const tasks = useTasks();
  const dispatch = useTasksDispatch();

  let lastId = Math.max(...tasks.map((item) => item.id));

  return (
    <>
      <input
        placeholder="Add task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={() => {
          setText("");
          dispatch({
            type: "added",
            id: ++lastId,
            text: text,
          });
        }}
      >
        Add
      </button>
    </>
  );
}
