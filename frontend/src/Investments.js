import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import AlertBox from "./AlertBox";
import { jwtDecode } from "jwt-decode";

function Investments() {

  const [amount, setAmount] = useState("");
  const [months, setMonths] = useState("");
  const [type, setType] = useState("FD");
  const [userId, setUserId] = useState("");
  const [investments, setInvestments] = useState([]);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const token = localStorage.getItem("token");

  const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);

  const expectedReturn = investments.reduce(
    (sum, inv) =>
      sum + inv.amount * (1 + inv.interestRate / 100 * (inv.months / 12)),
    0
  );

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
          setUserId(uid);

          axios.get(`http://localhost:8081/investment/user/${uid}`)
            .then(response => {
              setInvestments(response.data);
            });

        });

    } catch (error) {

      setMessage("Invalid session");
      setMessageType("error");
      window.location.href = "/";

    }

  }, []);

  const applyInvestment = () => {

    if (!amount || !months || amount <= 0 || months <= 0) {
      setMessage("Enter valid amount and duration");
      setMessageType("error");
      return;
    }

    axios.post("http://localhost:8081/investment/create", {
      userId: userId,
      type: type,
      amount: amount,
      months: months,
      interestRate: 7
    })
      .then(() => {

        setMessage("Investment created successfully");
        setMessageType("success");

        axios.get(`http://localhost:8081/investment/user/${userId}`)
          .then(res => setInvestments(res.data));

        setAmount("");
        setMonths("");

      })
      .catch(() => {
        setMessage("Investment failed");
        setMessageType("error");
      });

  };

  return (
    <>
      <Navbar />

      <div
        style={{
          background: "linear-gradient(180deg,#F6F7FB,#ECEEFA)",
          minHeight: "100vh",
          padding: "40px"
        }}
      >

        <div style={{ maxWidth: "900px", margin: "auto" }}>

          <AlertBox message={message} type={messageType} />

          {/* Investment Form */}
          <div style={cardStyle}>

            <h2 style={{ marginBottom: "20px" }}>Investments</h2>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                style={inputStyle}
              >
                <option value="FD">Fixed Deposit</option>
                <option value="RD">Recurring Deposit</option>
              </select>

              <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                style={inputStyle}
              />

              <input
                type="number"
                placeholder="Months"
                value={months}
                onChange={(e) => setMonths(e.target.value)}
                style={inputStyle}
              />

              <button onClick={applyInvestment} style={buttonStyle}>
                Invest
              </button>

            </div>

          </div>

          {/* Summary Cards */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              marginBottom: "30px",
              flexWrap: "wrap"
            }}
          >

            <div style={summaryCard}>
              <h4>Total Invested</h4>
              <p>₹{totalInvested.toFixed(2)}</p>
            </div>

            <div style={summaryCard}>
              <h4>Expected Value</h4>
              <p>₹{expectedReturn.toFixed(2)}</p>
            </div>

            <div style={summaryCard}>
              <h4>Active Investments</h4>
              <p>{investments.length}</p>
            </div>

          </div>

          {/* Investments Table */}
          <div style={cardStyle}>

            <h3>Your Investments</h3>

            <table style={tableStyle}>

              <thead>
                <tr>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Months</th>
                  <th>Interest</th>
                </tr>
              </thead>

              <tbody>

                {investments.length === 0 ? (

                  <tr>
                    <td colSpan="4" style={{ padding: "10px" }}>
                      No investments yet
                    </td>
                  </tr>

                ) : (

                  investments.map(inv => (

                    <tr key={inv.id}>
                      <td>{inv.type}</td>
                      <td>₹{inv.amount}</td>
                      <td>{inv.months}</td>
                      <td>{inv.interestRate}%</td>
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

const cardStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  marginBottom: "35px",
  boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
  border: "1px solid #f0f0f5"
};

const inputStyle = {
  padding: "10px",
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

const tableStyle = {
  width: "100%",
  marginTop: "20px",
  borderCollapse: "collapse"
};

const summaryCard = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  flex: "1",
  minWidth: "200px",
  textAlign: "center"
};

export default Investments;