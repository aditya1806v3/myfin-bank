import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import AlertBox from "./AlertBox";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const [accountNumber, setAccountNumber] = useState("");
  const [balance, setBalance] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [userId, setUserId] = useState("");

  const [amount, setAmount] = useState("");
  const [receiverId, setReceiverId] = useState("");
  const [transferAmount, setTransferAmount] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {

    if (!token || token === "undefined") {
      window.location.href = "/";
      return;
    }

    const decoded = jwtDecode(token);
    const email = decoded.sub;

    axios.get(`http://localhost:8081/account/email/${encodeURIComponent(email)}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(response => {

      if (!response.data) return;

      setAccountNumber(response.data.accountNumber);
      setBalance(response.data.balance);
      setUserId(response.data.userId);

      const accountId = response.data.id;
      if (!accountId) return;

      axios.get(`http://localhost:8081/transaction/history/${accountId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setTransactions(res.data));

    })
    .catch(error => {
      console.log("Account fetch failed:", error.response?.data);
    });

  }, [token]);

  const depositMoney = () => {
    if (!amount) {
      setMessage("Enter amount");
      setMessageType("error");
      return;
    }

    axios.post(
      `http://localhost:8081/transaction/deposit?userId=${userId}&amount=${amount}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    )
    .then(res => {
      setMessage(res.data);
      setMessageType("success");
      setAmount("");
    })
    .catch(() => {
      setMessage("Deposit failed");
      setMessageType("error");
    });
  };

  const withdrawMoney = () => {
    if (!amount) {
      setMessage("Enter amount");
      setMessageType("error");
      return;
    }

    axios.post(
      `http://localhost:8081/transaction/withdraw?userId=${userId}&amount=${amount}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    )
    .then(res => {
      setMessage(res.data);
      setMessageType("success");
      setAmount("");
    })
    .catch(() => {
      setMessage("Withdraw failed");
      setMessageType("error");
    });
  };

  const transferMoney = () => {
    if (!receiverId || !transferAmount) {
      setMessage("Enter receiver ID and amount");
      setMessageType("error");
      return;
    }

    axios.post(
      `http://localhost:8081/transaction/transfer?senderUserId=${userId}&receiverUserId=${receiverId}&amount=${transferAmount}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    )
    .then(res => {
      setMessage(res.data);
      setMessageType("success");
      setReceiverId("");
      setTransferAmount("");
    })
    .catch(() => {
      setMessage("Transfer failed");
      setMessageType("error");
    });
  };

  const cardStyle = {
    background: "white",
    padding: "30px",
    borderRadius: "14px",
    marginBottom: "30px",
    boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
    border: "1px solid #f0f0f5",
    transition: "all 0.25s ease",
    cursor: "pointer"
  };

  // 🔥 Hover handlers (applied everywhere)
  const handleHover = (e) => {
    e.currentTarget.style.transform = "translateY(-6px)";
    e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.15)";
  };

  const handleLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 4px 14px rgba(0,0,0,0.08)";
  };

  return (
    <>
      <Navbar />

      <div style={{
        background: "linear-gradient(180deg,#F6F7FB,#ECEEFA)",
        minHeight: "100vh",
        padding: "40px"
      }}>

        <div style={{ maxWidth: "900px", margin: "auto" }}>

          <AlertBox message={message} type={messageType} />

          {/* Hero */}
          <div style={{
            background: "linear-gradient(135deg,#5A4FCF,#7A6FF0)",
            color: "white",
            padding: "40px",
            borderRadius: "14px",
            marginBottom: "30px",
            boxShadow: "0 10px 25px rgba(90,79,207,0.3)"
          }}>
            <h1 style={{ marginBottom: "10px" }}>Welcome to MyFin Bank</h1>
            <p style={{ opacity: "0.9" }}>
              Manage your account, deposits, withdrawals and transfers easily.
            </p>
          </div>

          {/* Account */}
          <div style={cardStyle} onMouseOver={handleHover} onMouseOut={handleLeave}>
            <h3>🏦 Account Details</h3>
            <p style={{ color: "#666" }}>Account Number: {accountNumber}</p>

            <div style={{
              background: "linear-gradient(135deg,#5A4FCF,#7A6FF0)",
              color: "white",
              padding: "25px",
              borderRadius: "12px",
              marginTop: "15px"
            }}>
              <p style={{ opacity: "0.8" }}>Available Balance</p>
              <h1 style={{ fontSize: "36px", margin: "5px 0" }}>₹{balance}</h1>
              <p style={{ fontSize: "12px", opacity: "0.7" }}>Updated just now</p>
            </div>
          </div>

          {/* Investments */}
          <div style={cardStyle} onMouseOver={handleHover} onMouseOut={handleLeave}>
            <h3>💰 Investments</h3>
            <p>Start Fixed Deposit or Recurring Deposit.</p>
            <button onClick={()=>navigate("/investments")} style={primaryBtn}>Open Investments</button>
          </div>

          {/* Loans */}
          <div style={cardStyle} onMouseOver={handleHover} onMouseOut={handleLeave}>
            <h3>🏦 Loans</h3>
            <p>Apply for a loan and calculate your EMI.</p>
            <button onClick={()=>navigate("/loan")} style={primaryBtn}>Apply for Loan</button>
          </div>

          {/* Deposit */}
          <div style={cardStyle} onMouseOver={handleHover} onMouseOut={handleLeave}>
            <h3>💳 Deposit / Withdraw</h3>

            <div style={{ display:"flex", gap:"12px", flexWrap:"wrap" }}>
              <input type="number" placeholder="Enter amount" value={amount}
                onChange={(e)=>setAmount(e.target.value)} style={inputStyle} />

              <button onClick={depositMoney} style={{...btn, background:"#4CAF50"}}>Deposit</button>
              <button onClick={withdrawMoney} style={{...btn, background:"#f44336"}}>Withdraw</button>
            </div>
          </div>

          {/* Transfer */}
          <div style={cardStyle} onMouseOver={handleHover} onMouseOut={handleLeave}>
            <h3>💸 Transfer Money</h3>

            <div style={{ display:"flex", gap:"12px", flexWrap:"wrap" }}>
              <input placeholder="Receiver ID" value={receiverId} onChange={(e)=>setReceiverId(e.target.value)} style={inputStyle}/>
              <input placeholder="Amount" value={transferAmount} onChange={(e)=>setTransferAmount(e.target.value)} style={inputStyle}/>
              <button onClick={transferMoney} style={primaryBtn}>Transfer</button>
            </div>
          </div>

          {/* Transactions */}
          <div style={cardStyle} onMouseOver={handleHover} onMouseOut={handleLeave}>
            <h3>📊 Transaction History</h3>

            <table style={{ width:"100%", marginTop:"15px", borderCollapse:"collapse" }}>
              <thead>
                <tr>
                  <th style={th}>Type</th>
                  <th style={th}>Amount</th>
                  <th style={th}>Date</th>
                </tr>
              </thead>

              <tbody>
                {transactions.length === 0 ? (
                  <tr><td colSpan="3">No transactions yet</td></tr>
                ) : (
                  transactions.map(t=>(
                    <tr key={t.id}
                      onMouseOver={(e)=>e.currentTarget.style.background="#f4f6ff"}
                      onMouseOut={(e)=>e.currentTarget.style.background="white"}
                    >
                      <td style={td}>{t.type}</td>
                      <td style={{
                        ...td,
                        fontWeight:"bold",
                        color: t.type==="DEPOSIT"?"green": t.type==="WITHDRAW"?"red":"orange"
                      }}>
                        ₹{t.amount}
                      </td>
                      <td style={td}>{new Date(t.date).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </>
  );
}

const primaryBtn = {
  background: "#5A4FCF",
  color: "white",
  border: "none",
  padding: "10px 22px",
  borderRadius: "6px",
  cursor: "pointer"
};

const btn = {
  color:"white",
  border:"none",
  padding:"10px 18px",
  borderRadius:"6px",
  cursor:"pointer"
};

const inputStyle = {
  padding:"10px",
  borderRadius:"6px",
  border:"1px solid #ccc"
};

const th = {
  borderBottom:"2px solid #eee",
  padding:"12px",
  textAlign:"left"
};

const td = {
  padding:"10px"
};

export default Dashboard;