import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import CreateAccount from "./CreateAccount";
import Balance from "./Balance";
import Deposit from "./Deposit";
import Withdraw from "./Withdraw";
import Transactions from "./Transactions";
import Loan from "./Loan";
import AdminLoan from "./AdminLoan";
import Investments from "./Investments";
import AdminDashboard from "./AdminDashboard";
import AdminChat from "./AdminChat";
import Notifications from "./Notifications";
import AdminUsers from "./AdminUsers";
import AdminNotifications from "./AdminNotifications";

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/balance" element={<Balance />} />
        <Route path="/deposit" element={<Deposit />} />
        <Route path="/withdraw" element={<Withdraw />} />
        <Route path="/transactions" element={<Transactions />} />

        <Route path="/loan" element={<Loan />} />
        <Route path="/investments" element={<Investments />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin-loans" element={<AdminLoan />} />
        <Route path="/admin-chat" element={<AdminChat />} />
        <Route path="/admin-users" element={<AdminUsers />} />
        <Route path="/admin-notifications" element={<AdminNotifications />} />

        <Route path="/notifications" element={<Notifications />} />

      </Routes>
    </Router>
  );
}

export default App;