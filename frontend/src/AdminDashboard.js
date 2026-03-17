import React from "react";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {

  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div style={{
        background: "linear-gradient(180deg,#F6F7FB,#ECEEFA)",
        minHeight: "100vh",
        padding: "40px"
      }}>

        <div style={{
          maxWidth: "1000px",
          margin: "auto"
        }}>

          <h2 style={{
            marginBottom: "30px",
            fontWeight: "600"
          }}>
            Admin Dashboard
          </h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px"
          }}>

            <div style={cardStyle} onClick={() => navigate("/admin-loans")}>
              <h3>Manage Loans</h3>
              <p>Approve or reject loan requests</p>
            </div>

            <div style={cardStyle} onClick={() => navigate("/admin-chat")}>
              <h3>Customer Messages</h3>
              <p>View and respond to users</p>
            </div>

            <div style={cardStyle} onClick={() => navigate("/admin-notifications")}>
              <h3>Notifications</h3>
              <p>Send system alerts to users</p>
            </div>

            <div style={cardStyle} onClick={() => navigate("/admin-users")}>
              <h3>Manage Users</h3>
              <p>Activate / deactivate accounts</p>
            </div>

          </div>

        </div>

      </div>
    </>
  );
}

const cardStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "14px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  cursor: "pointer",
  transition: "0.2s",
  border: "1px solid #f0f0f5"
};

export default AdminDashboard;