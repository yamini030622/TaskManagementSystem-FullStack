import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/Auth.css";
import API from "../services/api";
import Swal from "sweetalert2";

function Signup() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

 const handleSignup = async (e) => {
  e.preventDefault();

  console.log("Signup button clicked");
  console.log("User Data:", user);

  if (user.password !== user.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const response = await API.post("/auth/register", {
      name: user.name,
      email: user.email,
      password: user.password,
    });

    console.log("Backend Response:", response.data);

    alert("Registration Successful");
    navigate("/login");
  } catch (error) {
  console.error("Signup Error:", error);
  console.log("Error Data:", error.response?.data);

  const message =
    error.response?.data?.message ||
    error.response?.data ||
    "";

  if (message === "Account already exists") {
    Swal.fire({
      icon: "info",
      title: "Account Already Exists",
      text: "Please login with your existing account.",
    }).then(() => {
      navigate("/login");
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Registration Failed",
      text: message || "Something went wrong!",
    });
  }
}
};

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Create Account</h1>

        <form onSubmit={handleSignup}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
          />

          <button type="submit">
            Sign Up
          </button>
        </form>

        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;