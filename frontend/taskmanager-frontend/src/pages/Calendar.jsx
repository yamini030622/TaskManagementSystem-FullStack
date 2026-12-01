import { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import API from "../services/api";
import "../css/Calendar.css";

function CalendarPage() {
  const [tasks, setTasks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const userId = localStorage.getItem("userId");

      const response = await API.get(
        `/auth/tasks/${userId}`
      );

      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const selectedDateString =
  selectedDate.getFullYear() +
  "-" +
  String(selectedDate.getMonth() + 1).padStart(2, "0") +
  "-" +
  String(selectedDate.getDate()).padStart(2, "0");

  const filteredTasks = tasks.filter(
    (task) => task.dueDate === selectedDateString
  );
  const upcomingTasks = tasks
  .filter(
    (t) =>
      t.dueDate &&
      new Date(t.dueDate) >= new Date()
  )
  .sort(
    (a, b) =>
      new Date(a.dueDate) -
      new Date(b.dueDate)
  )
  .slice(0, 5);

  return (
    <div className="calendar-container">
      <h1>Task Calendar</h1>

      <div className="calendar-stats">
  <div className="stat-box">
    <h3>{tasks.length}</h3>
    <p>Total Tasks</p>
  </div>

  <div className="stat-box">
    <h3>
      {
        tasks.filter(
          (t) =>
            t.dueDate ===
            new Date().toLocaleDateString("en-CA")
        ).length
      }
    </h3>
    <p>Today</p>
  </div>

  <div className="stat-box">
    <h3>
      {
        tasks.filter(
          (t) =>
            t.dueDate &&
            new Date(t.dueDate) < new Date()
        ).length
      }
    </h3>
    <p>Overdue</p>
  </div>
</div>

<Calendar
  onChange={setSelectedDate}
  value={selectedDate}
  tileContent={({ date }) => {
    const count = tasks.filter(
      (task) =>
        task.dueDate ===
        date.toLocaleDateString("en-CA")
    ).length;

    return count > 0 ? (
      <p className="task-count">
        {count}
      </p>
    ) : null;
  }}
  tileClassName={({ date }) => {
    const hasTask = tasks.some(
      (task) =>
        task.dueDate ===
        date.toLocaleDateString("en-CA")
    );

    return hasTask
      ? "has-task"
      : null;
  }}
/>

      <h2 style={{ marginTop: "30px" }}>
        Tasks on {selectedDateString}
      </h2>

      {filteredTasks.length === 0 ? (
        <p>No tasks for this date.</p>
      ) : (
        filteredTasks.map((task) => (
          <div
            key={task.id}
            className="calendar-task-card"
          >
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <span>{task.status}</span>
          </div>
        ))
      )}
    </div>
  );
}

export default CalendarPage;