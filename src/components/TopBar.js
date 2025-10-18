// src/components/TopBar.js

import React from 'react';
import { FaSignOutAlt } from 'react-icons/fa'; // Đừng quên: npm install react-icons
import '../styles/TopBar.css'; // Import file CSS
const TopBar = ({ user }) => {
  const handleLogout = () => {
    // Thêm logic đăng xuất ở đây (ví dụ: xóa token, redirect...)
    alert('Đã đăng xuất!');
  };

  return (
    <div className="top-bar">
      {/* Phần tiêu đề bên trái */}
      <div className="brand-title">
        <h1>DÒNG HỌ NGUYỄN HOÀNG</h1>
      </div>

      {/* Phần người dùng bên phải */}
      <div className="user-section">
        <div className="user-info">
          <img src="/images/username.png" alt="User Avatar" className="user-avatar" />
          <span className="user-name">{user.name}</span>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <FaSignOutAlt className="logout-icon" />
          <span>Đăng xuất</span>
        </button>
      </div>
    </div>
  );
};

export default TopBar;