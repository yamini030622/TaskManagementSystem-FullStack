import { useEffect, useState } from "react";
import "../css/Profile.css";
import { FaUserEdit } from "react-icons/fa";
import API from "../services/api";
import userPhoto from "../assets/userPhoto.jpg";


function Profile() {
  const [editing, setEditing] = useState(false);

  const [newName, setNewName] = useState(
    localStorage.getItem("userName") ||
      "Saraswathi"
  );

  const [name, setName] = useState(
    localStorage.getItem("userName") ||
      "Saraswathi"
  );

  const [tasks, setTasks] = useState([]);

  const email =
    localStorage.getItem("userEmail") ||
    "user@gmail.com";

  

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

  const saveProfile = () => {
    localStorage.setItem(
      "userName",
      newName
    );

    setName(newName);
    setEditing(false);
  };

  const totalTasks = tasks.length;

  const completedTasks =
    tasks.filter(
      (t) => t.status === "Completed"
    ).length;

  const pendingTasks =
    tasks.filter(
      (t) => t.status === "To Do"
    ).length;

  const progressTasks =
    tasks.filter(
      (t) => t.status === "In Progress"
    ).length;

  return (
    <div className="profile-container">
      <div className="profile-card">

        <div className="profile-left">
         <img
  src={
    localStorage.getItem("userPhoto") ||
    "/default-profile.png"
  }
  alt="Profile"
  className="profile-image"
/>

          <h2>{name}</h2>
          <p>{email}</p>

          <button
            className="edit-btn"
            onClick={() =>
              setEditing(true)
            }
          >
            <FaUserEdit />
            Edit Profile
          </button>
        </div>

        <div className="profile-right">

          <div className="stats-grid">

            <div className="stat-card">
              <h1>{totalTasks}</h1>
              <p>Total Tasks</p>
            </div>

            <div className="stat-card">
              <h1>{completedTasks}</h1>
              <p>Completed</p>
            </div>

            <div className="stat-card">
              <h1>{pendingTasks}</h1>
              <p>Pending</p>
            </div>

            <div className="stat-card">
              <h1>{progressTasks}</h1>
              <p>In Progress</p>
            </div>

          </div>

          <div className="info-card">
            <h3>
              Account Information
            </h3>

            <p>
              <strong>Name:</strong>{" "}
              {name}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {email}
            </p>

            <p>
              <strong>Role:</strong>
              {" "}User
            </p>

            <p>
              <strong>Joined:</strong>
              {" "}June 2026
            </p>
          </div>

        </div>
      </div>

      {editing && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>Edit Profile</h2>

            <input
              type="text"
              value={newName}
              onChange={(e) =>
                setNewName(
                  e.target.value
                )
              }
              placeholder="Enter name"
            />

            <div className="modal-buttons">
              <button
                onClick={saveProfile}
              >
                Save
              </button>

              <button
                className="cancel-btn"
                onClick={() =>
                  setEditing(false)
                }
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

export default Profile;