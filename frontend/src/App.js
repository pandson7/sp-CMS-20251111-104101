import React, { useState, useEffect } from 'react';
import './App.css';

const API_BASE_URL = 'https://v0nx15q4mc.execute-api.us-east-1.amazonaws.com/prod/api';

function App() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/customers`);
      if (response.ok) {
        const data = await response.json();
        setCustomers(data);
      } else {
        setError('Failed to fetch customers');
      }
    } catch (err) {
      setError('Network error occurred');
    }
    setLoading(false);
  };

  const searchCustomers = async (query) => {
    if (!query.trim()) {
      fetchCustomers();
      return;
    }
    
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/customers/search?q=${encodeURIComponent(query)}`);
      if (response.ok) {
        const data = await response.json();
        setCustomers(data);
      } else {
        setError('Failed to search customers');
      }
    } catch (err) {
      setError('Network error occurred');
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const url = editingCustomer 
        ? `${API_BASE_URL}/customers/${editingCustomer.customerId}`
        : `${API_BASE_URL}/customers`;
      
      const method = editingCustomer ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(editingCustomer ? 'Customer updated successfully!' : 'Customer created successfully!');
        setFormData({ name: '', email: '', phone: '', address: '' });
        setShowForm(false);
        setEditingCustomer(null);
        fetchCustomers();
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'Operation failed');
      }
    } catch (err) {
      setError('Network error occurred');
    }
    setLoading(false);
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address
    });
    setShowForm(true);
  };

  const handleDelete = async (customerId) => {
    if (!window.confirm('Are you sure you want to delete this customer?')) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/customers/${customerId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setSuccess('Customer deleted successfully!');
        fetchCustomers();
      } else {
        setError('Failed to delete customer');
      }
    } catch (err) {
      setError('Network error occurred');
    }
    setLoading(false);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingCustomer(null);
    setFormData({ name: '', email: '', phone: '', address: '' });
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    searchCustomers(query);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Customer Information Management System</h1>
      </header>

      <main className="main-content">
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="controls">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search customers by name or email..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="search-input"
            />
          </div>
          
          <button 
            onClick={() => setShowForm(true)}
            className="btn btn-primary"
            disabled={loading}
          >
            Add New Customer
          </button>
        </div>

        {showForm && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Name:</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Email:</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Phone:</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Address:</label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    required
                    rows="3"
                  />
                </div>
                
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : (editingCustomer ? 'Update' : 'Create')}
                  </button>
                  <button type="button" onClick={handleCancel} className="btn btn-secondary">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="customers-section">
          <h2>Customers ({customers.length})</h2>
          
          {loading && <div className="loading">Loading...</div>}
          
          {!loading && customers.length === 0 && (
            <div className="empty-state">
              <p>No customers found. {searchQuery ? 'Try a different search term or' : ''} Add your first customer to get started!</p>
            </div>
          )}
          
          {!loading && customers.length > 0 && (
            <div className="customers-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Registration Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((customer) => (
                    <tr key={customer.customerId}>
                      <td>{customer.name}</td>
                      <td>{customer.email}</td>
                      <td>{customer.phone}</td>
                      <td>{customer.address}</td>
                      <td>{new Date(customer.registrationDate).toLocaleDateString()}</td>
                      <td>
                        <button 
                          onClick={() => handleEdit(customer)}
                          className="btn btn-small btn-secondary"
                          disabled={loading}
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(customer.customerId)}
                          className="btn btn-small btn-danger"
                          disabled={loading}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
