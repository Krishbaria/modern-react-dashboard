
import { useState } from "react";
import {
  Users,
  ShoppingCart,
  DollarSign,
  Package,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import Sidebar from "./components/Sidebar.jsx";
import Navbar from "./components/Navbar.jsx";
import "./App.css";

const initialUsers = [
  { id: 1, name: "John Doe", email: "john@gmail.com", role: "Admin", status: "Active" },
  { id: 2, name: "Sarah Smith", email: "sarah@gmail.com", role: "User", status: "Active" },
  { id: 3, name: "Mike Johnson", email: "mike@gmail.com", role: "Editor", status: "Inactive" },
  { id: 4, name: "Emily Brown", email: "emily@gmail.com", role: "User", status: "Active" },
  { id: 5, name: "David Wilson", email: "david@gmail.com", role: "Admin", status: "Active" },
];

function App() {
  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "User",
    status: "Active",
  });

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.role}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const activeUsers = users.filter(
    (user) => user.status === "Active"
  ).length;

  function openAddForm() {
    setEditingUser(null);
    setFormData({
      name: "",
      email: "",
      role: "User",
      status: "Active",
    });
    setShowForm(true);
  }

  function openEditForm(user) {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    });
    setShowForm(true);
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (editingUser) {
      setUsers(
        users.map((user) =>
          user.id === editingUser.id
            ? { ...user, ...formData }
            : user
        )
      );
    } else {
      setUsers([
        ...users,
        { id: Date.now(), ...formData },
      ]);
    }

    setShowForm(false);
  }

  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  }

  return (
    <div className="app-container">
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <main className="main-content">
        <Navbar setIsOpen={setIsOpen} />

        <div className="dashboard-content">
          <div className="page-heading">
            <div>
              <h1>Dashboard Overview</h1>
              <p>Welcome back! Here's what's happening today.</p>
            </div>

            <button className="add-btn" onClick={openAddForm}>
              <Plus size={18} />
              Add User
            </button>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon purple">
                <Users size={24} />
              </div>
              <div>
                <p>Total Users</p>
                <h2>{users.length}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <DollarSign size={24} />
              </div>
              <div>
                <p>Active Users</p>
                <h2>{activeUsers}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">
                <ShoppingCart size={24} />
              </div>
              <div>
                <p>Total Orders</p>
                <h2>245</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon blue">
                <Package size={24} />
              </div>
              <div>
                <p>Total Products</p>
                <h2>128</h2>
              </div>
            </div>
          </div>

          <div className="table-container">
            <div className="table-header">
              <div>
                <h2>Recent Users</h2>
                <p>Manage your users here.</p>
              </div>

              <div className="search-box">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>
                        <span className={`status ${user.status.toLowerCase()}`}>
                          {user.status}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-btn"
                            onClick={() => openEditForm(user)}
                            aria-label="Edit user"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(user.id)}
                            aria-label="Delete user"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan="5">No users found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>{editingUser ? "Edit User" : "Add New User"}</h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter name"
                required
              />

              <label>Email</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />

              <label>Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option>User</option>
                <option>Admin</option>
                <option>Editor</option>
              </select>

              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>

              <button type="submit" className="add-btn modal-submit">
                {editingUser ? "Update User" : "Save User"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
