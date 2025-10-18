// src/pages/UserPage.js

import React from 'react';
import FamilyTree from '../components/FamilyTree';
import '../styles/styles.css'; // Import file CSS riêng cho UserPage

const UserPage = () => {
  return (
    // Chỉ cần hiển thị duy nhất component FamilyTree ở đây
    <FamilyTree />
  );
};

export default UserPage;