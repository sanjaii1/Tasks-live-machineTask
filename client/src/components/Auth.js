import React, { useState } from "react";
import { loginUser, registerUser } from "../services/api";

const Auth = ({ onLoginSuccess }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isRegistering) {
        const data = await registerUser(authForm);
        if (data.error || data.message) {
          setError(data.error || data.message);
          return;
        }
        setIsRegistering(false);
        setAuthForm({ ...authForm, password: "" });
        alert("Registration successful! Please login.");
      } else {
        const data = await loginUser({ email: authForm.email, password: authForm.password });
        if (data.error) {
          setError(data.error);
          return;
        }
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        onLoginSuccess(data.user);
      }
    } catch (err) {
      setError("Authentication failed");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", backgroundColor: "#f3f4f6" }}>
      <div style={{ backgroundColor: "#ffffff", padding: "40px", borderRadius: "16px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", width: "100%", maxWidth: "400px" }}>
        <h1 style={{ textAlign: "center", color: "#111827", marginBottom: "24px" }}>{isRegistering ? "Create Account" : "Welcome Back"}</h1>
        {error && <div style={{ backgroundColor: "#fee2e2", color: "#dc2626", padding: "12px", borderRadius: "8px", marginBottom: "16px", fontSize: "14px", textAlign: "center" }}>{error}</div>}
        <form onSubmit={handleAuthSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {isRegistering && (
            <input 
              placeholder="Full Name" 
              value={authForm.name} 
              onChange={(e) => setAuthForm({...authForm, name: e.target.value})}
              required
              style={{ padding: "12px", borderRadius: "8px", border: "1px solid #d1d5db" }}
            />
          )}
          <input 
            type="email" 
            placeholder="Email Address" 
            value={authForm.email} 
            onChange={(e) => setAuthForm({...authForm, email: e.target.value})}
            required
            style={{ padding: "12px", borderRadius: "8px", border: "1px solid #d1d5db" }}
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={authForm.password} 
            onChange={(e) => setAuthForm({...authForm, password: e.target.value})}
            required
            style={{ padding: "12px", borderRadius: "8px", border: "1px solid #d1d5db" }}
          />
          <button type="submit" style={{ padding: "12px", borderRadius: "8px", border: "none", backgroundColor: "#4f46e5", color: "white", fontWeight: "600", cursor: "pointer" }}>
            {isRegistering ? "Sign Up" : "Login"}
          </button>
        </form>
        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px", color: "#6b7280" }}>
          {isRegistering ? "Already have an account?" : "Don't have an account?"}
          <button 
            onClick={() => { setIsRegistering(!isRegistering); setError(""); }} 
            style={{ background: "none", border: "none", color: "#4f46e5", fontWeight: "600", cursor: "pointer", marginLeft: "5px" }}
          >
            {isRegistering ? "Login" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;
