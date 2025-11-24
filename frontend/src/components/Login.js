import React, { useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import {
  loginRequest,
  loginSuccess,
  loginFailure
} from '../actions/authActions';

const Login = () => {
  const dispatch = useDispatch();
  const authState = useSelector((state) => state.auth);

  const [username, setUsername] = useState('testuser');
  const [password, setPassword] = useState('password123');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Dispatch: tell Redux we started login
    dispatch(loginRequest());

    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        username,
        password
      });

      const { token } = response.data;

      localStorage.setItem('token', token); // optional

      // Dispatch success action with token
      dispatch(loginSuccess(token));
    } catch (error) {
      dispatch(loginFailure('Invalid username or password'));
    }
  };

  return (
    <div style={{ maxWidth: '400px' }}>
      <h2>Login</h2>
      <p>Use <strong>testuser</strong> / <strong>password123</strong></p>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Username:</label><br />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Password:</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%' }}
          />
        </div>

        <button type="submit" disabled={authState.loading}>
          {authState.loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      {authState.error && (
        <p style={{ color: 'red', marginTop: '10px' }}>{authState.error}</p>
      )}
    </div>
  );
};

export default Login;
