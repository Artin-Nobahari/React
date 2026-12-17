
import { useState } from "react";

export default function ToDo() {
  const [tasks, setTask] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [importance, setImportance] = useState("no");

  function addTask() {
    if (title.trim() === "" && description.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: title,
      description: description,
      status: false,
      importance: importance,
    };

    setTask([...tasks, newTask]);
    setTitle("");
    setDescription("");
  }

  function deleteTask(id) {
    setTask(tasks.filter((task) => task.id !== id));
  }

  function statusTask(id) {
    setTask(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status: !task.status }
          : task
      )
    );
  }

  return (
    <section className="flex flex-col gap-4">
      {/* add task */}
      <div className="flex justify-between">
        <input
          type="text"
          placeholder="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          type="button"
          className="btn-primary"
          onClick={addTask}
        >
          add +
        </button>
      </div>

      {/* list tasks */}
      <div className="flex flex-col gap-2">
        {tasks.map((task) => (
          <div key={task.id} className="flex gap-2 justify-evenly">
            <input
              type="checkbox"
              checked={task.status}
              onChange={() => statusTask(task.id)}
            />

            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Importance: {task.importance}</p>

            <button onClick={() => deleteTask(task.id)} className="px-4 rounded-full bg-red-500">
              delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
