
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/Auth.css";
import API from "../services/api";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import { FcGoogle } from "react-icons/fc";

function Login() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/auth/login", {
        email: user.email,
        password: user.password,
      });

      localStorage.setItem(
        "userId",
        response.data.id
      );

      localStorage.setItem(
        "userName",
        response.data.name
      );

      localStorage.setItem(
        "userEmail",
        response.data.email
      );

      alert("Login Successful");
      navigate("/dashboard");

    } catch (error) {
      console.error(error);

      alert(
        error.response?.data ||
        "Login Failed"
      );
    }
  };

  const googleLogin = async () => {
    try {
      const result = await signInWithPopup(
        auth,
        provider
      );

      const googleUser = result.user;

      const response = await API.post(
        "/auth/google-login",
        {
          name: googleUser.displayName,
          email: googleUser.email,
        }
      );

      localStorage.setItem(
        "userId",
        response.data.id
      );

      localStorage.setItem(
        "userName",
        response.data.name
      );

      localStorage.setItem(
        "userEmail",
        response.data.email
      );

      if (response.data.photoURL) {
        localStorage.setItem(
          "userPhoto",
          response.data.photoURL
        );
      }

      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      alert(
        error.response?.data ||
        error.message
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Welcome Back</h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />

          <button type="submit">
            Login
          </button>

          <button
            type="button"
            className="google-btn"
            onClick={googleLogin}
          >
            <FcGoogle size={22} />
            Continue with Google
          </button>
        </form>

        <p>
          Don't have an account?
          <Link to="/"> Signup</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;