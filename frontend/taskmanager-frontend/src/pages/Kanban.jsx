import { useEffect, useState } from "react";
import API from "../services/api";
import "../css/Kanban.css";

function Kanban() {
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

  const updateStatus = async (task, status) => {
    try {
      await API.put(`/auth/task/${task.id}`, {
        title: task.title,
        description: task.description,
        status: status,
      });

      loadTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const backlog = tasks.filter(
    (t) => t.status === "Backlog"
  );

  const todo = tasks.filter(
    (t) => t.status === "To Do"
  );

  const progress = tasks.filter(
    (t) => t.status === "In Progress"
  );

  const completed = tasks.filter(
    (t) => t.status === "Completed"
  );

  return (
    <div className="kanban-container">
      <h1>Kanban Board</h1>

      <div className="kanban-board">

        <div className="kanban-column">
          <div className="column-title backlog">
            BACKLOG ({backlog.length})
          </div>

          {backlog.map((task) => (
            <div className="kanban-card" key={task.id}>
              <h3>{task.title}</h3>
              <p>{task.description}</p>

              <button
                onClick={() =>
                  updateStatus(task, "To Do")
                }
              >
                Move →
              </button>
            </div>
          ))}
        </div>

        <div className="kanban-column">
          <div className="column-title todo">
            TO DO ({todo.length})
          </div>

          {todo.map((task) => (
            <div className="kanban-card" key={task.id}>
              <h3>{task.title}</h3>
              <p>{task.description}</p>

              <button
                onClick={() =>
                  updateStatus(
                    task,
                    "In Progress"
                  )
                }
              >
                Start →
              </button>
            </div>
          ))}
        </div>

        <div className="kanban-column">
          <div className="column-title progress">
            IN PROGRESS ({progress.length})
          </div>

          {progress.map((task) => (
            <div className="kanban-card" key={task.id}>
              <h3>{task.title}</h3>
              <p>{task.description}</p>

              <button
                onClick={() =>
                  updateStatus(
                    task,
                    "Completed"
                  )
                }
              >
                Complete →
              </button>
            </div>
          ))}
        </div>

        <div className="kanban-column">
          <div className="column-title completed">
            COMPLETED ({completed.length})
          </div>

          {completed.map((task) => (
            <div className="kanban-card" key={task.id}>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Kanban;