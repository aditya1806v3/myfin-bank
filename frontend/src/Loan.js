import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import AlertBox from "./AlertBox";
import { jwtDecode } from "jwt-decode";

function Loan() {

  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [months, setMonths] = useState("");
  const [emi, setEmi] = useState("");
  const [loans, setLoans] = useState([]);
  const [userId, setUserId] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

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
          setUserId(uid);

          axios.get(`http://localhost:8081/loan/user/${uid}`)
            .then(response => {
              setLoans(response.data);
            });

        });

    } catch (error) {
      setMessage("Invalid session");
      setMessageType("error");
      window.location.href = "/";
    }

  }, [token]);

  const calculateEMI = () => {

    if (!amount || !rate || !months) {
      setMessage("Enter loan amount, interest rate and tenure.");
      setMessageType("error");
      return;
    }

    const P = parseFloat(amount);
    const r = parseFloat(rate) / (12 * 100);
    const n = parseInt(months);

    const emiValue =
      (P * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1);

    setEmi(emiValue.toFixed(2));
  };

  const applyLoan = () => {

    if (!amount || !rate || !months) {
      setMessage("Please fill all loan fields before applying.");
      setMessageType("error");
      return;
    }

    axios.post("http://localhost:8081/loan/apply", {
      userId: userId,
      loanAmount: amount,
      interestRate: rate,
      tenureMonths: months
    })
      .then(() => {

        setMessage("Loan applied successfully");
        setMessageType("success");

        // refresh loan list instead of reload
        axios.get(`http://localhost:8081/loan/user/${userId}`)
          .then(res => setLoans(res.data));

        setAmount("");
        setRate("");
        setMonths("");
        setEmi("");

      })
      .catch(() => {
        setMessage("Loan request failed");
        setMessageType("error");
      });

  };

  return (

    <>
      <Navbar />

      <div className="container mt-5">

        <AlertBox message={message} type={messageType} />

        <h2>Loan Calculator</h2>

        <div className="row mb-3">

          <div className="col-md-3">
            <input
              type="number"
              className="form-control"
              placeholder="Loan Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <input
              type="number"
              className="form-control"
              placeholder="Interest Rate"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <input
              type="number"
              className="form-control"
              placeholder="Tenure (months)"
              value={months}
              onChange={(e) => setMonths(e.target.value)}
            />
          </div>

        </div>

        <button className="btn btn-primary me-2" onClick={calculateEMI}>
          Calculate EMI
        </button>

        {emi && (
          <h3 style={{ marginTop: "15px" }}>Monthly EMI: ₹{emi}</h3>
        )}

        <button
          className="btn btn-success mt-3"
          onClick={applyLoan}
        >
          Apply Loan
        </button>

        <hr />

        <h2>Your Loans</h2>

        <table className="table table-striped table-bordered mt-4">

          <thead>
            <tr>
              <th>Amount</th>
              <th>Interest</th>
              <th>Months</th>
              <th>EMI</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {loans.length === 0 ? (
              <tr>
                <td colSpan="5">No loans yet</td>
              </tr>
            ) : (

              loans.map((loan) => (
                <tr key={loan.id}>
                  <td>{loan.loanAmount}</td>
                  <td>{loan.interestRate}%</td>
                  <td>{loan.tenureMonths}</td>
                  <td>₹{parseFloat(loan.emi).toFixed(2)}</td>
                  <td>
                    <span
                      className={`badge ${
                        loan.status === "PENDING"
                          ? "bg-warning"
                          : "bg-success"
                      }`}
                    >
                      {loan.status}
                    </span>
                  </td>
                </tr>
              ))

            )}

          </tbody>

        </table>

      </div>

    </>
  );
}

export default Loan;