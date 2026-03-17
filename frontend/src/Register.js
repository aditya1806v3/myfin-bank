import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AlertBox from "./AlertBox";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();

  const registerUser = async () => {

    if (!name || !email || !password) {
      setMessage("Please fill all fields");
      setMessageType("error");
      return;
    }

    try {

      await axios.post(
        "http://localhost:8081/auth/register",
        {
          name,
          email,
          password
        }
      );

      setSuccess(true);
      setMessage("Registration successful. Redirecting to login...");
      setMessageType("success");

      setTimeout(() => {
        navigate("/");
      }, 2000);

    } catch (error) {

      const msg = error.response?.data || "Registration Failed";
      setMessage(msg);
      setMessageType("error");

    }
  };

  return (

    <div style={{
      height: "100vh",
      background: "linear-gradient(135deg,#5A4FCF,#7A6FF0)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>

      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "12px",
        width: "320px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
        textAlign: "center"
      }}>

        <h2 style={{color:"#5A4FCF", marginBottom:"20px"}}>
          MyFin Bank Register
        </h2>

        <AlertBox message={message} type={messageType} />

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={registerUser}
          style={buttonStyle}
        >
          Register
        </button>

        <p style={{marginTop:"15px"}}>
          Already have an account?{" "}
          <span
            style={{color:"#5A4FCF", cursor:"pointer", fontWeight:"bold"}}
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>

      </div>

    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ddd",
  fontSize: "14px"
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  background: "#5A4FCF",
  color: "white",
  border: "none",
  borderRadius: "6px",
  fontSize: "16px",
  cursor: "pointer"
};

export default Register;