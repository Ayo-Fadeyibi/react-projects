import React, { useState } from 'react';
import { auth, provider } from '../firebase/config';
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { Link, useNavigate } from 'react-router-dom'; 
import { FcGoogle } from "react-icons/fc";
import '../css/Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleEmailLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password); 
      alert(`Welcome back, ${userCredential.user.email}!`);
      navigate('/'); 
    } catch (error) {
      alert("Invalid email or password. Please try again.");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      alert(`Welcome, ${result.user.displayName}!`);
      navigate('/');
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="loginPage">
      <div className="loginFormContainer">
        <div className="loginForm">
          <h2>Welcome Back</h2>
          <p className="subtitle">Enter your details to stay connected.</p>

          <div className="inputGroup">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="inputGroup">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="mainBtn" onClick={handleEmailLogin}>Sign In</button>
          
          <div className="divider"><span>OR</span></div>

          <button className="googleBtn" onClick={handleGoogleLogin}>
            <FcGoogle size={24} />
            Continue with Google
          </button>

          <p className="signupRedirect">
            Don't have an account? <Link to="/signup">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;