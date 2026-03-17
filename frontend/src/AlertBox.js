import React from "react";

function AlertBox({ message, type }) {

  if (!message) return null;

  const styles = {
    success: {
      background: "#e8f5e9",
      color: "#2e7d32"
    },
    error: {
      background: "#fdecea",
      color: "#b71c1c"
    },
    info: {
      background: "#e3f2fd",
      color: "#0d47a1"
    }
  };

  return (
    <div
      style={{
        padding: "12px",
        borderRadius: "6px",
        marginBottom: "15px",
        fontSize: "14px",
        ...styles[type]
      }}
    >
      {message}
    </div>
  );
}

export default AlertBox;