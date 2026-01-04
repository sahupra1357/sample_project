import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newUser, setNewUser] = useState({ name: '', email: '' });

  // IMPORTANT: Replace this with your actual Render backend URL after deployment
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [helloRes, usersRes] = await Promise.all([
        fetch(`${API_URL}/api/hello`),
        fetch(`${API_URL}/api/users`)
      ]);
      
      const helloData = await helloRes.json();
      const usersData = await usersRes.json();
      
      setMessage(helloData.message);
      setUsers(usersData);
    } catch (error) {
      console.error('Error fetching data:', error);
      setMessage('Error connecting to backend');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/api/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser)
      });
      const data = await response.json();
      alert(data.message);
      setNewUser({ name: '', email: '' });
      fetchData(); // Refresh the list
    } catch (error) {
      console.error('Error creating user:', error);
    }
  };

  return (
    <div className="App">
      <h1>Full Stack App</h1>
      <p className="subtitle">Frontend on Vercel + Backend on Render</p>
      
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <div className="card">
            <h2>📡 Backend Status</h2>
            <p className="message">{message}</p>
            <p className="api-url">API: {API_URL}</p>
          </div>

          <div className="card">
            <h2>👥 Users from Database</h2>
            <div className="users-grid">
              {users.map(user => (
                <div key={user.id} className="user-card">
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2>➕ Add New User</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Name"
                value={newUser.name}
                onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={newUser.email}
                onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                required
              />
              <button type="submit">Add User</button>
            </form>
          </div>

          <button className="refresh-btn" onClick={fetchData}>
            🔄 Refresh Data
          </button>
        </>
      )}
    </div>
  );
}

export default App;