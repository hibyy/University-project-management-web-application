import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import axios from 'axios';
import './Pagelogin.css';
import Logo from '../components/Logo';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL, // Set in .env file
  withCredentials: true, // For cookies
});

export default function Pagelogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); // Reset error message before request
  
    try {
      const response = await axios.post("http://localhost:3000/login", {
        email,
        password,
      }, { withCredentials: true });
  
      console.log("Login Successful:", response.data);
  
      const { user, token } = response.data;
  
      // Store the token securely in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("userRole", user.role);
  
      if (user.role === "admin") {
        navigate("/Admin");
      } else if (user.role === "etudiant") {
        navigate("/etudiant");
      } else if (user.role === "enseignant") {
        navigate("/sub-enseignant");
      } else if (user.role === "entreprise") {
        navigate("/sub-entreprise");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Login Error:", error.response ? error.response.data : error.message);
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