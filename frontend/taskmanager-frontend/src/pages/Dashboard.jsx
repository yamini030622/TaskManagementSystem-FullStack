import Sidebar from "../components/Sidebar";
import "../css/Dashboard.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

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

  const recentTasks = tasks.slice(0, 3);

  const upcomingDeadlines = tasks
    .filter((t) => t.dueDate)
    .sort(
      (a, b) =>
        new Date(a.dueDate) -
        new Date(b.dueDate)
    )
    .slice(0, 3);
    const completionPercentage =
  totalTasks === 0
    ? 0
    : Math.round(
        (completedTasks / totalTasks) *
          100
      );
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-content">
        <div className="welcome-card">
          <h1>
  Welcome Back{" "}
  {localStorage.getItem("userName")} 👋
</h1>
<p>
  Progress :
  {completionPercentage}% Completed
</p>
          <p>
            Manage your tasks and stay productive.
          </p>
        </div>

        <div className="stats-container">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <h1>{totalTasks}</h1>
          </div>

          <div className="stat-card">
            <h3>Pending Tasks</h3>
            <h1>{pendingTasks}</h1>
          </div>

          <div className="stat-card">
            <h3>Completed Tasks</h3>
            <h1>{completedTasks}</h1>
          </div>
        </div>

        <div className="bottom-cards">
          <div className="recent-card">
            <h2>Recent Tasks</h2>

            {recentTasks.length === 0 ? (
              <div className="task-item">
                No tasks available
              </div>
            ) : (
              recentTasks.map((task) => (
                <div
                  className="task-item"
                  key={task.id}
                >
                  ✔ {task.title}
                </div>
              ))
            )}
          </div>

          <div className="deadline-card">
            <h2>Upcoming Deadlines</h2>

            {upcomingDeadlines.length === 0 ? (
              <div className="deadline-item">
                No deadlines
              </div>
            ) : (
              upcomingDeadlines.map((task) => (
                <div
                  className="deadline-item"
                  key={task.id}
                >
                  📅 {task.title} -{" "}
                  {task.dueDate}
                </div>
              ))
            )}
          </div>

          <div className="quick-card">
            <h2>Quick Actions</h2>

            <button
              className="quick-btn"
              onClick={() =>
                navigate("/tasks")
              }
            >
              Create Task
            </button>

            <button
              className="quick-btn"
              onClick={() =>
                navigate("/calendar")
              }
            >
              Open Calendar
            </button>

            <button
              className="quick-btn"
              onClick={() =>
                navigate("/kanban")
              }
            >
              Open Kanban
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;