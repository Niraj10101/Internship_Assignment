import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadUsers() {
    try {
      // change this URL to match your backend
      const response = await fetch("http://localhost:5004/users");
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      console.log("Error loading users:", err);
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = async (userId) => {
    try {
      // change this URL to match your backend DELETE route
      const response = await fetch(`http://localhost:5003/delete-user/${userId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        console.log("Failed to delete user");
        return;
      }

      // remove user from local state
      const updatedUsers = users.filter((user) => user._id !== userId);
      setUsers(updatedUsers);
    } catch (err) {
      console.log("Error deleting user:", err);
    }
  };

  let content = null;

  if (loading) {
    content = <p>Loading...</p>;
  } else if (error) {
    content = <p>{error}</p>;
  } else if (users.length === 0) {
    content = <p>No Users Found</p>;
  } else {
    content = (
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.age}</td>
              <td>
                <button onClick={() => handleDelete(user._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Assignment 14 - Delete User</h1>
      {content}
    </div>
  );
}

export default App;

