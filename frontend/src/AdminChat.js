import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function AdminChat() {

  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {

    axios.get("http://localhost:8081/chat/all")
      .then(res => {
        setMessages(res.data);
      })
      .catch(err => {
        console.error(err);
      });

  }, []);

  const sendReply = () => {

    axios.post("http://localhost:8081/chat/send", {
      senderId: 0,
      receiverId: selectedUser,
      message: reply
    })
    .then(() => {
      alert("Reply sent");
      window.location.reload();
    });

  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "40px" }}>
        <h2>Customer Messages</h2>

        {messages.length === 0 ? (
          <p>No messages yet.</p>
        ) : (
          <table border="1" cellPadding="10">
            <thead>
              <tr>
                <th>User</th>
                <th>Message</th>
                <th>Reply</th>
              </tr>
            </thead>

            <tbody>
              {messages.map((msg) => (
                <tr key={msg.id}>
                  <td>{msg.senderId}</td>
                  <td>{msg.message}</td>

                  <td>
                    <input
                      type="text"
                      placeholder="Reply..."
                      onChange={(e) => {
                        setReply(e.target.value);
                        setSelectedUser(msg.senderId);
                      }}
                    />

                    <button onClick={sendReply}>
                      Send
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        )}

      </div>
    </>
  );
}

export default AdminChat;