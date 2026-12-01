import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import "../css/Analytics.css";

import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function Analytics() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const userId =
        localStorage.getItem("userId");

      if (!userId) return;

      const response = await API.get(
        `/auth/tasks/${userId}`
      );

      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const completed = tasks.filter(
    (t) => t.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (t) => t.status !== "Completed"
  ).length;

  const backlog = tasks.filter(
    (t) => t.status === "Backlog"
  ).length;

  const todo = tasks.filter(
    (t) => t.status === "To Do"
  ).length;

  const inProgress = tasks.filter(
    (t) => t.status === "In Progress"
  ).length;

  const high = tasks.filter(
    (t) => t.priority === "High"
  ).length;

  const medium = tasks.filter(
    (t) => t.priority === "Medium"
  ).length;

  const low = tasks.filter(
    (t) => t.priority === "Low"
  ).length;

  const pieData = {
    labels: [
      "Completed",
      "Pending",
    ],
    datasets: [
      {
        data: [
          completed,
          pending,
        ],
        backgroundColor: [
          "#f4b6c8",
          "#ffd6e0",
        ],
      },
    ],
  };

  const statusData = {
    labels: [
      "Backlog",
      "To Do",
      "In Progress",
      "Completed",
    ],
    datasets: [
      {
        label: "Tasks",
        data: [
          backlog,
          todo,
          inProgress,
          completed,
        ],
        backgroundColor:
          "#f4b6c8",
      },
    ],
  };

  const priorityData = {
    labels: [
      "High",
      "Medium",
      "Low",
    ],
    datasets: [
      {
        label: "Priority",
        data: [
          high,
          medium,
          low,
        ],
        backgroundColor: [
          "#ff7b7b",
          "#ffcf70",
          "#9fd8a3",
        ],
      },
    ],
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="analytics-container">
        <h1>
          📊 Task Analytics
        </h1>

        <div className="analytics-grid">
          <div className="chart-card">
            <h2>
              Completed vs Pending
            </h2>
            <Pie data={pieData} />
          </div>

          <div className="chart-card">
            <h2>
              Status Overview
            </h2>
            <Bar data={statusData} />
          </div>

          <div className="chart-card">
            <h2>
              Priority Overview
            </h2>
            <Pie
              data={priorityData}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;