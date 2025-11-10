// components/Login.js
import React, { useState } from 'react';
import { apiFetch } from '../api';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handle = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/login', 'POST', { email, password });
      if (res.token) {
        onLogin(res.user, res.token);
      } else {
        alert(res.error || 'Login failed');
      }
    } catch (err) {
      console.error('Login request failed:', err);
      alert('Login request failed, check console.');
    }
  };

  return (
    <form onSubmit={handle}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />
      <button type="submit">Login</button>
    </form>
  );
}
