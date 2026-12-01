import { useEffect, useState } from "react";
import API from "../services/api";
import "../css/Task.css";

function Tasks() {
  const [showModal, setShowModal] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "Backlog",
    priority: "Medium",
    dueDate: "",
  });

  const [editId, setEditId] = useState(null);

  const filteredTasks = tasks.filter((t) => {
    const matchesSearch = t.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      t.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  useEffect(() => {
    loadTasks();
  }, []);
  const totalTasks = tasks.length;

const completedTasks = tasks.filter(
  (t) => t.status === "Completed"
).length;

const pendingTasks = tasks.filter(
  (t) => t.status !== "Completed"
).length;

const highPriorityTasks = tasks.filter(
  (t) => t.priority === "High"
).length;

  const loadTasks = async () => {
    try {
      const userId = localStorage.getItem("userId");

      if (!userId) return;

      const response = await API.get(
        `/auth/tasks/${userId}`
      );

      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const editTask = (t) => {
    setTask({
      title: t.title,
      description: t.description,
      status: t.status,
      priority: t.priority || "Medium",
      dueDate: t.dueDate || "",
    });

    setEditId(t.id);
    setShowModal(true);
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/auth/task/${id}`);
      loadTasks();
    } catch (error) {
      console.log(error);
      alert("Failed to delete task");
    }
  };

  const saveTask = async () => {
    try {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        alert("Please login again.");
        return;
      }

      const taskData = {
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        dueDate: task.dueDate,
      };

      if (editId) {
        await API.put(
          `/auth/task/${editId}`,
          taskData
        );
      } else {
        await API.post("/auth/task", {
          userId: Number(userId),
          ...taskData,
        });
      }

      loadTasks();

      setTask({
        title: "",
        description: "",
        status: "Backlog",
        priority: "Medium",
        dueDate: "",
      });

      setEditId(null);
      setShowModal(false);
    } catch (error) {
      console.log(error);
      alert("Failed to save task");
    }
  };

  return (
    <div className="tasks-container">
      <div className="tasks-header">
        <h1>My Tasks</h1>
        <div className="task-filters">
  <input
    type="text"
    placeholder="Search tasks..."
    value={search}
    onChange={(e) =>
      setSearch(e.target.value)
    }
  />

  <select
    value={statusFilter}
    onChange={(e) =>
      setStatusFilter(e.target.value)
    }
  >
    <option>All</option>
    <option>Backlog</option>
    <option>To Do</option>
    <option>In Progress</option>
    <option>Completed</option>
  </select>
</div>
        <button
          className="create-btn"
          onClick={() => {
            setEditId(null);

            setTask({
              title: "",
              description: "",
              status: "To Do",
                priority: "Medium",
              dueDate: "",
            });

            setShowModal(true);
          }}
        >
          + Create Task
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-card">
          <div className="empty-icon">📋</div>

          <p>
            Create your first task and start
            organizing your work efficiently.
          </p>

          <button
            className="empty-btn"
            onClick={() => {
              setEditId(null);

              setTask({
                title: "",
                description: "",
                status: "To Do",
                dueDate: "",
              });

              setShowModal(true);
            }}
          >
            + Create First Task
          </button>
        </div>
      ) : (
        <div className="task-grid">
          {filteredTasks.map((t) => (
            <div className="task-card" key={t.id}>
             <h3>{t.title}</h3>

<p>{t.description}</p>

{t.dueDate && (
  <p>
    📅 Due: {t.dueDate}
  </p>
)}

{t.priority && (
  <p>
    🔥 Priority: {t.priority}
  </p>
)}

<span className="status-badge">
  {t.status}
</span>

              <div className="task-actions">
                <button
                  className="edit-btn"
                  onClick={() => editTask(t)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(t.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>
              {editId
                ? "Edit Task"
                : "Create Task"}
            </h2>

            <input
              type="text"
              name="title"
              placeholder="Task Title"
              value={task.title}
              onChange={handleChange}
            />

            <textarea
              name="description"
              placeholder="Task Description"
              value={task.description}
              onChange={handleChange}
            />

            <select
              name="status"
              value={task.status}
              onChange={handleChange}
            >
              <option>Backlog</option>
              <option>To Do</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
            <select
  name="priority"
  value={task.priority}
  onChange={handleChange}
>
  <option>Low</option>
  <option>Medium</option>
  <option>High</option>
</select>
            <input
              type="date"
              name="dueDate"
              value={task.dueDate}
              onChange={handleChange}
            />

            <div className="modal-buttons">
              <button onClick={saveTask}>
                {editId
                  ? "Update Task"
                  : "Save Task"}
              </button>

              <button
                className="cancel-btn"
                onClick={() => {
                  setShowModal(false);
                  setEditId(null);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tasks;