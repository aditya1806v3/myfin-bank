import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function AdminUsers() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    axios.get("http://localhost:8081/admin/users")
      .then(res => {
        setUsers(res.data);
      });

  }, []);

  const activateUser = (id) => {

    axios.put(`http://localhost:8081/admin/activate/${id}`)
      .then(() => {
        window.location.reload();
      });

  };

  const deactivateUser = (id) => {

    axios.put(`http://localhost:8081/admin/deactivate/${id}`)
      .then(() => {
        window.location.reload();
      });

  };

  return (

    <>
      <Navbar />

      <div className="container mt-5">

        <h2>Admin User Management</h2>

        <table className="table table-bordered mt-4">

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {users.map(user => (

              <tr key={user.id}>

                <td>{user.name}</td>

                <td>{user.email}</td>

                <td>
                  {user.active ? "ACTIVE" : "INACTIVE"}
                </td>

                <td>

                  {user.active ? (

                    <button
                      className="btn btn-danger"
                      onClick={() => deactivateUser(user.id)}
                    >
                      Deactivate
                    </button>

                  ) : (

                    <button
                      className="btn btn-success"
                      onClick={() => activateUser(user.id)}
                    >
                      Activate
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

export default AdminUsers;