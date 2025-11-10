// App.js
import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import CourseList from './pages/CoursesList';
import { apiFetch } from './api';

export default function App() {
  const [user, setUser] = useState(null); // lưu user khi đăng nhập
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  const handleLogin = (userData, token) => {
    setUser(userData);
    setToken(token);
    localStorage.setItem('token', token);
  };

  const handleLogout = () => {
    setUser(null);
    setToken('');
    localStorage.removeItem('token');
  };

  return (
    <div>
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : (
        <div>
          <button onClick={handleLogout}>Logout</button>
          <CourseList token={token} />
        </div>
      )}
    </div>
  );
}
