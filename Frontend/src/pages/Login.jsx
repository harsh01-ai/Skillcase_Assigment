import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

import API from "../api/axios";
import { loginSuccess } from "../redux/authSlice";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const { data } = await API.post("/auth/login", {
                email,
                password,
            });

            dispatch(loginSuccess(data));

            navigate("/");

        } catch (err) {

            alert(err.response.data.message);

        }

    };

    return (
  <div className="auth-container">
    <div className="auth-card">

      <h2>Welcome Back 👋</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          Login
        </button>

      </form>

      <p>
        Don't have an account?{" "}
        <Link to="/register">Register</Link>
      </p>

    </div>
  </div>
);

}