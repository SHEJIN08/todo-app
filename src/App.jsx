import { useState, useEffect, useRef } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import { toast } from "react-toastify";

function App() {
  const [tasks, setTasks] = useState([]);

  const [taskText, setTaskText] = useState("");
  const [deadline, setDeadline] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const notifiedTasks = useRef(new Set());

  useEffect(() => {
    const today = new Date().setHours(0, 0, 0, 0);

    tasks.forEach((task) => {
      if (!task.isCompleted && task.deadline) {
        const deadlineDate = new Date(task.deadline + "T00:00:00").setHours(0,0,0, 0,);

        if (deadlineDate < today && !notifiedTasks.current.has(task.id)) {
          toast.warning(`Overdue Task: ${task.text}`, { autoClose: 5000 });

          notifiedTasks.current.add(task.id);
        }
      }
    });
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();

    if (!taskText.trim()) {
      toast.error("Please add description for task");
      return;
    }

    const newTask = {
      id: Date.now(),
      text: taskText,
      deadline: deadline,
      isCompleted: false,
    };

    setTasks([...tasks, newTask]);

    setTaskText("");
    setDeadline("");

    toast.success("Task added successfully");
  };

  const handleToggleComplete = (id) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });

    setTasks(updatedTasks);
  };

  const handleDeleteTask = (id) => {
    const remainingTask = tasks.filter((task) => task.id !== id);
    setTasks(remainingTask);
    toast.info("Task deleted");
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditingText(task.text);
  };

  const saveEdit = (id) => {
    if (!editingText.trim()) {
      toast.error("Task cannot be empty");
      return;
    }

    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, text: editingText } : task,
    );

    setTasks(updatedTasks);
    setEditingId(null);
    setEditingText("");
    toast.success("Task updated!");
  };

  return (
    <div className="App">
      <h1>My Task Manager</h1>

      <form onSubmit={handleAddTask} className="add-task-form">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li
            key={task.id}
            className={`task-item ${task.isCompleted ? "task-completed" : "task-active"}`}
          >
            {editingId === task.id ? (
              <div style={{ display: "flex", gap: "10px", flexGrow: 1 }}>
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  style={{ flexGrow: 1 }}
                />
                <button onClick={() => saveEdit(task.id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </div>
            ) : (
              <>
                <input
                  type="checkbox"
                  checked={task.isCompleted}
                  onChange={() => handleToggleComplete(task.id)}
                />

                <span style={{ flexGrow: 1 }}>{task.text}</span>

                {task.deadline && (
                  <span className="task-deadline">(Due: {task.deadline})</span>
                )}

                <button onClick={() => startEditing(task)}>Edit</button>
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;
