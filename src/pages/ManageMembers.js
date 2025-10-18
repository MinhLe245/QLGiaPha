import React, { useState } from 'react';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import './ManageMembers.css'; // File CSS cho trang này

// --- COMPONENT FORM MINH HỌA (CHƯA CÓ LOGIC) ---
const MemberForm = ({ member, onClose }) => {
  // Nếu có 'member' được truyền vào, form sẽ ở chế độ sửa
  const isEditing = !!member;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <form onSubmit={(e) => e.preventDefault()}>
          <h2>{isEditing ? 'Chỉnh Sửa Thành Viên' : 'Thêm Thành Viên Mới'}</h2>
          
          <div className="form-group">
            <label htmlFor="name">Họ Tên</label>
            {/* Dùng defaultValue để hiển thị dữ liệu minh họa khi sửa */}
            <input id="name" type="text" name="name" defaultValue={isEditing ? member.name : ''} required />
          </div>

          <div className="form-group">
            <label htmlFor="birthYear">Năm Sinh</label>
            <input id="birthYear" type="number" name="birthYear" defaultValue={isEditing ? member.birthYear : ''} required />
          </div>

          <div className="form-group">
            <label htmlFor="gender">Giới Tính</label>
            <select id="gender" name="gender" defaultValue={isEditing ? member.gender : 'male'}>
              <option value="male">Nam</option>
              <option value="female">Nữ</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Hủy</button>
            <button type="submit" className="btn-save">Lưu</button>
          </div>
        </form>
      </div>
    </div>
  );
};


// --- COMPONENT TRANG CHÍNH ---
const ManageMembers = () => {
  // State để điều khiển việc đóng/mở form
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);

  // Dữ liệu thành viên minh họa
  const demoMembers = [
    { id: 1, name: 'Nguyễn Hoàng An', birthYear: 1940, gender: 'male', avatarUrl: '/images/userman.svg' },
    { id: 2, name: 'Trần Thị Tâm', birthYear: 1942, gender: 'female', avatarUrl: '/images/userwoman.png' },
    { id: 3, name: 'Nguyễn Hoàng Bảo', birthYear: 1965, gender: 'male', avatarUrl: '/images/userman.svg' },
  ];

  const handleAdd = () => {
    setEditingMember(null); // Không có dữ liệu, form sẽ là "Thêm mới"
    setIsModalOpen(true);
  };

  const handleEdit = (member) => {
    setEditingMember(member); // Truyền dữ liệu minh họa, form sẽ là "Chỉnh sửa"
    setIsModalOpen(true);
  };

  return (
    <div className="manage-members-container">
      <div className="header">
        <h1>Quản Lý Thành Viên</h1>
        <button className="btn-add" onClick={handleAdd}>
          <FaPlus /> Thêm Thành Viên
        </button>
      </div>

      <div className="table-wrapper">
        <table className="members-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Họ Tên</th>
              <th>Năm Sinh</th>
              <th>Giới Tính</th>
              <th>Hành Động</th>
            </tr>
          </thead>
          <tbody>
            {demoMembers.map(member => (
              <tr key={member.id}>
                <td>{member.id}</td>
                <td>
                  <div className="user-cell">
                    <img src={member.avatarUrl} alt={member.name} className="avatar" />
                    <span>{member.name}</span>
                  </div>
                </td>
                <td>{member.birthYear}</td>
                <td>{member.gender === 'male' ? 'Nam' : 'Nữ'}</td>
                <td>
                  <button title="Sửa" className="btn-action btn-edit" onClick={() => handleEdit(member)}><FaEdit /></button>
                  <button title="Xóa" className="btn-action btn-delete" onClick={() => alert(`Bạn vừa nhấn xóa thành viên ID: ${member.id}`)}><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Hiển thị form khi isModalOpen là true */}
      {isModalOpen && (
        <MemberForm 
          member={editingMember}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default ManageMembers;