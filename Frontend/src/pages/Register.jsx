import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

import API from "../api/axios";

export default function Register(){

    const navigate = useNavigate();

    const [name,setName]=useState("");

    const [email,setEmail]=useState("");

    const [password,setPassword]=useState("");

    const handleSubmit=async(e)=>{

        e.preventDefault();

        try{

            await API.post("/auth/register",{

                name,
                email,
                password

            });

            alert("Registered Successfully");

            navigate("/login");

        }

        catch(err){

            alert(err.response.data.message);

        }

    }

    return (
  <div className="auth-container">

    <div className="auth-card">

      <h2>Create Account 🚀</h2>

      <form onSubmit={handleSubmit}>

        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          Register
        </button>

      </form>

      <p>
        Already have an account?{" "}
        <Link to="/login">Login</Link>
      </p>

    </div>

  </div>
);

}