import "../css/Settings.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Settings() {
  const navigate = useNavigate();

  const [showPasswordModal, setShowPasswordModal] =
    useState(false);

  const [password, setPassword] =
    useState("");

  const [emailNotify, setEmailNotify] =
    useState(false);

  const [taskReminder, setTaskReminder] =
    useState(false);

  useEffect(() => {
    const email =
      localStorage.getItem(
        "emailNotify"
      ) === "true";

    const reminder =
      localStorage.getItem(
        "taskReminder"
      ) === "true";

    setEmailNotify(email);
    setTaskReminder(reminder);

    const theme =
      localStorage.getItem("theme");

    if (theme === "dark") {
      document.body.classList.add(
        "dark"
      );
    }
  }, []);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const editProfile = () => {
    navigate("/profile");
  };

  const savePassword = () => {
    localStorage.setItem(
      "password",
      password
    );

    alert(
      "Password updated successfully"
    );

    setPassword("");
    setShowPasswordModal(false);
  };

  const setLight = () => {
    document.body.classList.remove(
      "dark"
    );

    localStorage.setItem(
      "theme",
      "light"
    );
  };

  const setDark = () => {
    document.body.classList.add(
      "dark"
    );

    localStorage.setItem(
      "theme",
      "dark"
    );
  };

  return (
    <div className="settings-container">
      <div className="settings-card">

        <h1>Settings</h1>

        <div className="setting-section">
          <h3>Account</h3>

          <button
            onClick={editProfile}
          >
            Edit Profile
          </button>

          <button
            onClick={() =>
              setShowPasswordModal(true)
            }
          >
            Change Password
          </button>
        </div>

        <div className="setting-section">
          <h3>Notifications</h3>

          <label>
            <input
              type="checkbox"
              checked={emailNotify}
              onChange={(e) => {
                setEmailNotify(
                  e.target.checked
                );

                localStorage.setItem(
                  "emailNotify",
                  e.target.checked
                );
              }}
            />
            Email Notifications
          </label>

          <label>
            <input
              type="checkbox"
              checked={taskReminder}
              onChange={(e) => {
                setTaskReminder(
                  e.target.checked
                );

                localStorage.setItem(
                  "taskReminder",
                  e.target.checked
                );
              }}
            />
            Task Reminders
          </label>
        </div>

        <div className="setting-section">
          <h3>Appearance</h3>

          <button
            onClick={setLight}
          >
            Light Mode
          </button>

          <button
            onClick={setDark}
          >
            Dark Mode
          </button>
        </div>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

        {showPasswordModal && (
          <div className="modal-overlay">
            <div className="modal-box">
              <h2>
                Change Password
              </h2>

              <input
                type="password"
                placeholder="Enter new password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
              />

              <div className="modal-buttons">
                <button
                  onClick={
                    savePassword
                  }
                >
                  Save
                </button>

                <button
                  className="cancel-btn"
                  onClick={() =>
                    setShowPasswordModal(
                      false
                    )
                  }
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Settings;