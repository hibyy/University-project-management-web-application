import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import axios from 'axios';
import './Pagelogin.css';
import Logo from '../components/Logo';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  withCredentials: true,
});

export default function Pagelogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    
    try {
      const response = await api.post("/login", {
        email,
        password,
      });
      
      const { token, user } = response.data;

      // Store all necessary data in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("userEmail", user.email);
      
      // Store team information if user is a student
      if (user.role === "etudiant") {
        localStorage.setItem("equipeId", user.equipeId || '');
        localStorage.setItem("chefEquipe", user.chefEquipe ? 'true' : 'false');
        localStorage.setItem("teamStatus", user.equipe?.status || 'Incomplete');
        
        // Store team skills if available
        if (user.equipe?.skillsRequired) {
          localStorage.setItem("teamSkills", JSON.stringify(user.equipe.skillsRequired));
        }
      }

      // Redirect based on role
      switch(user.role) {
        case "admin":
          navigate("/Admin");
          break;
        case "etudiant":
          navigate("/Student");
          break;
        case "enseignant":
          navigate("/Professor");
          break;
        case "entreprise":
          navigate("/Company");
          break;
        default:
          navigate("/");
      }
      
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
      setError(error.response?.data?.error || "Login failed. Please try again.");
    }
  };

  return (
    <>
      <div className="sidelogo"><Logo /></div>
      <div className="logwrapper">
        <div className="loginwrapper">
          <form className="loginfrom" onSubmit={handleLogin}>
            <Logo theme={'dark'} />
            <p className="welcomeback">Welcome back! Log in to your account</p>
            {error && <p className="error-message">{error}</p>}
            <div className="inputformat">
              <i className="bx bxs-envelope"></i>
              <input
                type="email"
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label><b>Email</b></label>
            </div>
            <div className="inputformat">
              <i className="bx bxs-lock-alt"></i>
              <input
                className="passinput"
                type="password"
                placeholder=" "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label><b>Password</b></label>
            </div>
            <div className="remember-forgot">
              <div>
                <input type="checkbox" />
                <span>Remember me?</span>
              </div>
              <a href="#">Forgot Password</a>
            </div>
            <button type="submit" className="loginbtn">Log in</button>
          </form>
        </div>
        <div className="bottomright">
          <a href="#">Help and support</a>
        </div>
        <div className="bottomleft">
          <i className="bx bxs-phone"></i>
          <span>+213 48 749 452</span>
        </div>
      </div>
    </>
  );
}