import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../actions/authActions';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const [protectedMessage, setProtectedMessage] = useState('');

  useEffect(() => {
    const fetchProtectedData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/protected', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setProtectedMessage(
          `${response.data.message} (Hello, ${response.data.user.username})`
        );
      } catch (error) {
        console.error(error);
        setProtectedMessage('Could not load protected data.');
      }
    };

    if (token) {
      fetchProtectedData();
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    dispatch(logout());
  };

  return (
    <div>
      <h2>Dashboard (Protected)</h2>
      <p>{protectedMessage}</p>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Dashboard;
