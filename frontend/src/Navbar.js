import React from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import logo2 from "./assets/logo2.png";

function Navbar() {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  let isAdmin = false;

  if (token) {
    try {
      const decoded = jwtDecode(token);
      isAdmin = decoded.role === "ADMIN";
    } catch { }
  }

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={{
      background: "#5A4FCF",
      color: "white",
      padding: "15px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>

      <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer"
  }}
  onClick={() => navigate("/dashboard")}
>

  <img
    src={logo2}
    alt="logo"
    style={{
      width: "50px",
      height: "50px",
      objectFit: "contain"
    }}
  />

  <h2 style={{ margin: 0 }}>
    MyFin Bank
  </h2>

</div>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>

        <button onClick={() => navigate("/dashboard")} style={navButton}>
          Dashboard
        </button>

        <button onClick={() => navigate("/loan")} style={navButton}>
          Loan
        </button>

        <button onClick={() => navigate("/notifications")} style={navButton}>
          Notifications
        </button>

        {isAdmin && (
          <button
            onClick={() => navigate("/admin")}
            style={{
              background: "#00C897",
              border: "none",
              color: "white",
              padding: "8px 15px",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Admin
          </button>
        )}

        <button
          onClick={logout}
          style={{
            background: "#FF6B00",
            border: "none",
            color: "white",
            padding: "8px 15px",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

const navButton = {
  background: "transparent",
  border: "1px solid white",
  color: "white",
  padding: "6px 12px",
  borderRadius: "5px",
  cursor: "pointer"
};

export default Navbar;