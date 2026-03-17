import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function AdminLoan() {

  const [loans, setLoans] = useState([]);

  useEffect(() => {

    axios.get("http://localhost:8081/loan/all")
      .then(res => {
        setLoans(res.data);
      });

  }, []);

  const approveLoan = (id) => {

    axios.put(`http://localhost:8081/loan/approve/${id}`)
      .then(() => {
        alert("Loan Approved");
        window.location.reload();
      });

  };

  return (

    <>
      <Navbar />

      <div style={{padding:"40px"}}>

        <h2>Admin Loan Panel</h2>

        <table border="1" cellPadding="10">

          <thead>
            <tr>
              <th>User</th>
              <th>Amount</th>
              <th>Interest</th>
              <th>Months</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {loans.map((loan) => (

              <tr key={loan.id}>

                <td>{loan.userId}</td>
                <td>{loan.loanAmount}</td>
                <td>{loan.interestRate}%</td>
                <td>{loan.tenureMonths}</td>
                <td>{loan.status}</td>

                <td>

                  {loan.status === "PENDING" && (

                    <button onClick={() => approveLoan(loan.id)}>
                      Approve
                    </button>

                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </>
  );
}

export default AdminLoan;