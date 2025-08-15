import React from 'react';
import { Link } from 'react-router-dom';
import { adminMenu } from '../../component/menuApp';
import './AdminHome.scss';

function Sidebar() {
  const userInfoString = localStorage.getItem('userInfo');
  const userInfo = userInfoString ? JSON.parse(userInfoString) : null;

  if (!userInfo) {
    return (
      <div className="admin-sidebar">
        <p className="warning">Bạn cần đăng nhập để sử dụng chức năng này.</p>
      </div>
    );
  }

  return (
    <div className="admin-sidebar">
      {adminMenu.map((group, index) => (
        <div key={index} className="menu-group">
          <div className="group-title">{group.name}</div>
          <ul>
            {group.menus.map((menu, i) => (
              <li key={i}>
                <Link to={menu.link}>{menu.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Sidebar;
