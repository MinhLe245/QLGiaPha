import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import './AdminLayout.css'
import { FaTachometerAlt, FaUsers, FaSitemap, FaUserShield } from 'react-icons/fa';
const AdminLayout = () => {
  const getNavLinkClass = ({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link';

  return (
    <div className="admin-layout">
      {/* --- THANH SIDEBAR --- */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h3>Trang Quản Trị</h3>
        </div>
        <nav className="sidebar-nav">
          <NavLink to="/admin" end className={getNavLinkClass}>
            <FaTachometerAlt />
            <span>Tổng Quan</span>
          </NavLink>
          <NavLink to="/admin/members" className={getNavLinkClass}>
            <FaUsers />
            <span>Quản Lý Thành Viên</span>
          </NavLink>
          <NavLink to="/admin/tree" className={getNavLinkClass}>
            <FaSitemap />
            <span>Quản Lý Cây Gia Phả</span>
          </NavLink>
          <NavLink to="/admin/roles" className={getNavLinkClass}>
            <FaUserShield />
            <span>Quản Lý Quyền</span>
          </NavLink>
        </nav>
      </aside>

      {/* --- KHU VỰC NỘI DUNG CHÍNH --- */}
      <main className="admin-content">
        <Outlet /> {/* Các trang con sẽ được render ở đây */}
      </main>
    </div>
  );
};

export default AdminLayout;