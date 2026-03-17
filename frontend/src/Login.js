import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AlertBox from "./AlertBox";
import logo from "./assets/logo.png";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const navigate = useNavigate();

  const loginUser = async () => {

  try {

    const response = await axios.post(
      "http://localhost:8081/auth/login",
      {
        email: email,
        password: password
      }
    );

    const token = response.data;

    if (!token || token.split(".").length !== 3) {
      setMessage(token || "Login Failed");
      setMessageType("error");
      return;
    }

    localStorage.setItem("token", token);

    navigate("/dashboard");

  } catch (error) {

    const msg =
      error.response?.data || "Login Failed";

    setMessage(msg);
    setMessageType("error");

  }

};

  return (

  <div style={{
    height: "100vh",
    background: "linear-gradient(135deg, #5A4FCF, #8A80F9)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }}>

    <form
      onSubmit={(e) => {
        e.preventDefault();
        loginUser();
      }}
      style={{
        background: "white",
        maxWidth: "350px",
        padding: "45px",
        borderRadius: "10px",
        width: "320px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
        textAlign: "center"
      }}
    >

        <img
          src={logo}
          alt="logo"
          style={{
            width: "100px",
            marginBottom: "20px"
          }}
        />

      <h2 style={{color:"#5A4FCF", marginBottom:"25px"}}>
        MyFin Bank
      </h2>

      <AlertBox message={message} type={messageType} />

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        style={inputStyle}
      />

      <button type="submit" style={buttonStyle}>
        Login
      </button>

      <p style={{marginTop:"15px"}}>
        Don't have an account?{" "}
        <span
          style={{color:"#5A4FCF", cursor:"pointer", fontWeight:"bold"}}
          onClick={() => navigate("/register")}
        >
          Register
        </span>
      </p>

    </form>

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

export default Login;