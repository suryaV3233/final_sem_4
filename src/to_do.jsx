import { useState } from "react";

export default function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const styles = {
    container: {
      textAlign: "center",
      marginTop: "40px",
    },
    input: {
      padding: "8px",
      width: "200px",
    },
    addButton: {
      padding: "8px 12px",
      marginLeft: "5px",
      cursor: "pointer",
    },
    list: {
      listStyle: "none",
      padding: 0,
      marginTop: "20px",
    },
    listItem: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      width: "300px",
      margin: "10px auto",
      padding: "8px",
      border: "1px solid #ccc",
      borderRadius: "5px",
    },
    completed: {
      textDecoration: "line-through",
      color: "gray",
    },
  };

  return (
    <div style={styles.container}>
      <h2>To-Do List</h2>

      <div>
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={styles.input}
        />
        <button onClick={addTask} style={styles.addButton}>
          Add
        </button>
      </div>

      <ul style={styles.list}>
        {tasks.map((t) => (
          <li key={t.id} style={styles.listItem}>
            <span
              onClick={() => toggleComplete(t.id)}
              style={t.completed ? styles.completed : {}}
            >
              {t.text}
            </span>

            <button onClick={() => deleteTask(t.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
