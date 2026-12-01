import { useNavigate } from "react-router-dom";
import "../css/Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <h2>TaskFlow</h2>

      <ul>
        <li onClick={() => navigate("/dashboard")}>
          📊 Dashboard
        </li>

        <li onClick={() => navigate("/tasks")}>
          📝 My Tasks
        </li>

        <li onClick={() => navigate("/kanban")}>
          🗂️ Kanban Board
        </li>

        <li onClick={() => navigate("/calendar")}>
          📅 Calendar
        </li>
        <li onClick={() => navigate("/analytics")}>
  📊 Analytics
</li>

        <li onClick={() => navigate("/profile")}>
          👤 Profile
        </li>

        <li onClick={() => navigate("/settings")}>
          ⚙️ Settings
        </li>

        <li onClick={handleLogout}>
          🚪 Logout
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;