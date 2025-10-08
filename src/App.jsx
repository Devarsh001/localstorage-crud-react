import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState(() => {
    const storedUsers = localStorage.getItem('users');
    if (storedUsers) {
      return JSON.parse(storedUsers);
    }
    return [
      {
        id: "054c",
        name: "Devarsh Soni",
        email: "d@gmail.com",
        phone: "+91-98989 89898"
      }
    ];
  });
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });
  const [editingId, setEditingId] = useState(null);

  // Save users to localStorage whenever users state changes
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // For phone field, allow only numbers and limit to 10 digits
    if (name === 'phone') {
      const numericValue = value.replace(/[^0-9]/g, '');
      if (numericValue.length <= 10) {
        setFormData({
          ...formData,
          [name]: numericValue
        });
      }
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const generateId = () => {
    return Math.random().toString(36).substr(2, 4);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill all fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address');
      return;
    }

    if (formData.phone.length !== 10) {
      alert('Phone number must be exactly 10 digits');
      return;
    }

    if (editingId) {
      setUsers(users.map(user => 
        user.id === editingId 
          ? { ...user, name: formData.name, email: formData.email, phone: formData.phone }
          : user
      ));
      setEditingId(null);
    } else {
      const newUser = {
        id: generateId(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone
      };
      setUsers([...users, newUser]);
    }

    setFormData({ name: '', email: '', password: '', phone: '' });
  };

  const handleEdit = (user) => {
    setFormData({
      name: user.name,
      email: user.email,
      password: '',
      phone: user.phone
    });
    setEditingId(user.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this user?')) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: '', email: '', password: '', phone: '' });
  };

  return (
    <div className="container">
      <div className="header">
        <h1>User Management</h1>
      </div>

      <div className="main-content">
        <div className="form-section">
          <div className="card">
            <h2 className="card-title">{editingId ? 'Edit User' : 'Add User'}</h2>
            
            <div className="form">
              <div className="form-group">
                <label className="label">Name:</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter name"
                  className="input"
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="label">Email:</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  className="input"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="label">Password:</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  className="input"
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="label">Phone:</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="Enter phone (10 digits)"
                  className="input"
                  value={formData.phone}
                  onChange={handleInputChange}
                  maxLength="10"
                />
              </div>

              <div className="button-group">
                <button onClick={handleSubmit} className="submit-btn">
                  {editingId ? 'Update' : 'Add User'}
                </button>
                {editingId && (
                  <button onClick={handleCancel} className="cancel-btn">
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="table-section">
          <div className="card">
            <h2 className="card-title">User List</h2>
            
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.phone}</td>
                      <td>
                        <button
                          onClick={() => handleEdit(user)}
                          className="edit-btn"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="delete-btn"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;