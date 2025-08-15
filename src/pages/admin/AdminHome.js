import React from 'react';
import './AdminHome.scss';
import Sidebar from './Sidebar';
import { HeaderAdmin } from './HeaderAdmin';

function AdminHome() {
  return (
    <div className="admin-container">
      <HeaderAdmin />
      <div className="admin-body">
        <Sidebar />
        <div className="admin-content">
          <h2>Chào mừng đến với trang quản trị!</h2>
          <p>Chọn một mục trong menu bên trái để bắt đầu quản lý hệ thống.</p>
        </div>
      </div>
    </div>
  );
}

export default AdminHome;
