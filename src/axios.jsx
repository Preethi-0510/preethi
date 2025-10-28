import React, { useState, useEffect } from "react";
import axios from "axios";

function SimplePage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newItem, setNewItem] = useState({ name: "" });
  const [editingItem, setEditingItem] = useState(null);

  const API_URL = "https://jsonplaceholder.typicode.com/users";

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(API_URL);
        const mappedItems = response.data.map(user => ({
          id: user.id,
          name: user.name,
        }));
        setUsers(mappedItems);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();

    const userData = {
      name: newItem.name,
      username: "defaultUser",
      email: "example@email.com",
    };

    try {
      const response = await axios.post(API_URL, userData);
      const createdItem = {
        id: response.data.id || users.length + 1, 
        name: response.data.name,
      };
      setUsers([...users, createdItem]);
      setNewItem({ name: "" });
    } catch (error) {
      console.error("Error creating user:", error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const updatedData = {
      id: editingItem.id,
      name: editingItem.name,
      username: "updatedUser",
      email: "updated@email.com",
    };

    try {
      const response = await axios.put(`${API_URL}/${editingItem.id}`, updatedData);
      const updatedItem = {
        id: response.data.id,
        name: response.data.name,
      };
      setUsers(users.map(u => (u.id === updatedItem.id ? updatedItem : u)));
      setEditingItem(null);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setUsers(users.filter(u => u.id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  if (loading) return <div className="loading">Loading users...</div>;

  return (
    <div className="container">
      <h1>⭐ React CRUD with Users API</h1>

      <form onSubmit={editingItem ? handleUpdate : handleCreate} className="form">
        <input
          type="text"
          placeholder="Enter user name"
          value={editingItem ? editingItem.name : newItem.name}
          onChange={(e) =>
            editingItem
              ? setEditingItem({ ...editingItem, name: e.target.value })
              : setNewItem({ ...newItem, name: e.target.value })
          }
          required
        />
        <button type="submit">{editingItem ? "Update User" : "Add User"}</button>
        {editingItem && <button type="button" onClick={() => setEditingItem(null)}>Cancel</button>}
      </form>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>User Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td className="actions">
                <button onClick={() => setEditingItem(user)}> Edit</button>
                <button onClick={() => handleDelete(user.id)}> Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SimplePage;
