import axios from "axios";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // If you're using React Router

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000")
      .then((result) => setUsers(result.data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []); // Run only once when the component mounts

  return (
    <div className="d-flex vh-100 justify-content-center align-items-center bg-light">
      <div className="w-50 bg-white rounded p-3">
        <Link to="/create" className="btn btn-primary mb-3">
          Add +
        </Link>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {
            users.map((user, index) =>{
              return   <tr key={index}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Link to="/update" className="btn btn-sm btn-warning">
                      Edit
                    </Link>
                    <button className="btn btn-sm btn-danger">Delete</button>
                  </div>
                </td>
              </tr>
             } )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
