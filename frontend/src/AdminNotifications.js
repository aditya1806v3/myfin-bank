import React, { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function AdminNotifications() {

  const [userId, setUserId] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const sendNotification = () => {

    if (!userId || !message) {
      setStatus("Please fill all fields");
      return;
    }

    axios.post("http://localhost:8081/notification/send", {
      userId: userId,
      message: message
    })
    .then(() => {
      setStatus("Notification sent successfully");
      setUserId("");
      setMessage("");
    })
    .catch(() => {
      setStatus("Failed to send notification");
    });
  };

  return (
    <>
      <Navbar />

      <div style={{
        background: "linear-gradient(180deg,#F6F7FB,#ECEEFA)",
        minHeight: "100vh",
        padding: "40px"
      }}>

        <div style={{ maxWidth: "700px", margin: "auto" }}>

          <div style={{
            background: "#5A4FCF",
            color: "white",
            padding: "30px",
            borderRadius: "12px",
            marginBottom: "30px"
          }}>
            <h2>Admin Notifications</h2>
            <p>Send notifications to users</p>
          </div>

          <div style={{
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 14px rgba(0,0,0,0.08)"
          }}>

            <input
              type="number"
              placeholder="User ID"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              style={inputStyle}
            />

            <textarea
              placeholder="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{...inputStyle, height:"100px"}}
            />

            <button onClick={sendNotification} style={buttonStyle}>
              Send Notification
            </button>

            {status && (
              <p style={{marginTop:"10px"}}>{status}</p>
            )}

          </div>

        </div>
      </div>
    </>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const buttonStyle = {
  background: "#5A4FCF",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "6px",
  cursor: "pointer"
};

export default AdminNotifications;