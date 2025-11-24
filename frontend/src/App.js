// src/App.js
import React from 'react';
import { useSelector } from 'react-redux';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

function App() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return (
    <div style={{ fontFamily: 'Arial', margin: '20px' }}>
      <h1>Redux + JWT Demo</h1>
      {isAuthenticated ? <Dashboard /> : <Login />}
    </div>
  );
}

export default App;
