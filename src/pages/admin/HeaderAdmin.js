import React from 'react';
import { useNavigate } from 'react-router-dom';

export const HeaderAdmin = () => {
  const navigate = useNavigate();
  const userInfoString = localStorage.getItem('userInfo');
  const userInfo = userInfoString ? JSON.parse(userInfoString) : null;

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
    window.location.reload();
  };

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <div className="admin-header">
      <div className="logo">Admin Dashboard</div>

      <div className="header-right">
        {userInfo ? (
          <>
            <span className="welcome">Xin chào, {userInfo.username}</span>
            <button onClick={handleLogout}>Đăng xuất</button>
          </>
        ) : (
          <button onClick={handleLogin}>Đăng nhập</button>
        )}
      </div>
    </div>
  );
};
