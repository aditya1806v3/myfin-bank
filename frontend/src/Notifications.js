import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import { jwtDecode } from "jwt-decode";

function Notifications() {

  const [notifications, setNotifications] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {

    if (!token) {
      window.location.href = "/";
      return;
    }

    try {
      const decoded = jwtDecode(token);
      const email = decoded.sub;

      axios.get(`http://localhost:8081/account/email/${email}`)
        .then(res => {

          const uid = res.data.userId;

          axios.get(`http://localhost:8081/notification/user/${uid}`)
            .then(response => {
              setNotifications(response.data);
            });

        });

    } catch (error) {
      window.location.href = "/";
    }

  }, [token]);

  return (
    <>
      <Navbar />

      <div style={{
        background: "linear-gradient(180deg,#F6F7FB,#ECEEFA)",
        minHeight: "100vh",
        padding: "40px"
      }}>

        <div style={{ maxWidth: "900px", margin: "auto" }}>

          {/* Header */}
          <div style={{
            background: "linear-gradient(135deg,#5A4FCF,#7A6FF0)",
            color: "white",
            padding: "30px",
            borderRadius: "12px",
            marginBottom: "30px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
          }}>
            <h2 style={{ margin: 0 }}>Notifications</h2>
            <p style={{ opacity: "0.9", marginTop: "5px" }}>
              Stay updated with your account activity
            </p>
          </div>

          {/* Notification Cards */}
          {notifications.length === 0 ? (

            <div style={emptyStyle}>
              No notifications yet
            </div>

          ) : (

            notifications.map((n) => (

              <div
                key={n.id}
                style={cardStyle}
              >

                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}>
                  <p style={{
                    fontSize: "16px",
                    fontWeight: "500",
                    margin: 0
                  }}>
                    {n.message}
                  </p>

                  <span style={{
                    fontSize: "12px",
                    color: "#888"
                  }}>
                    ID: {n.id}
                  </span>
                </div>

                <div style={{
                  marginTop: "10px",
                  display: "flex",
                  justifyContent: "space-between"
                }}>

                  <span style={{
                    background: n.readStatus ? "#e0e0e0" : "#e8f0ff",
                    color: n.readStatus ? "#666" : "#2563eb",
                    padding: "4px 10px",
                    borderRadius: "20px",
                    fontSize: "12px"
                  }}>
                    {n.readStatus ? "Read" : "New"}
                  </span>

                </div>

              </div>

            ))

          )}

        </div>

      </div>
    </>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  marginBottom: "15px",
  boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
  border: "1px solid #f0f0f5",
  transition: "0.2s"
};

const emptyStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "12px",
  textAlign: "center",
  color: "#666",
  boxShadow: "0 4px 14px rgba(0,0,0,0.08)"
};

export default Notifications;