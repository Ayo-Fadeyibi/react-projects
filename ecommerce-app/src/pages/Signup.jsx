import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import '../css/Login.css'; // Reusing the Login.css for consistency

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      const auth = getAuth();
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      alert(`Account created for ${userCredential.user.email}`);
      navigate('/login'); 
    } catch (error) {
      // Friendly error handling for Firebase
      if (error.code === 'auth/email-already-in-use') {
        alert("This email is already registered.");
      } else {
        alert(error.message);
      }
    }
  };

  return (
    <div className="loginPage"> 
      <div className="loginFormContainer">
        <div className="loginForm">
          <h2>Create Account</h2>
          <p className="subtitle">Enter your details to get started.</p>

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
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="inputGroup">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Repeat your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button className="mainBtn" onClick={handleSignup}>Sign Up</button>

          <p className="signupRedirect">
            Already have an account? <Link to="/login">Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;