// src/components/FamilyTree.js

import React from 'react';

// Dữ liệu gia phả với tên cụ thể
const familyData = [
  // Đời 1: Cụ Tổ
  { id: 1, name: 'Nguyễn Hoàng An', birthYear: 1940, avatarUrl: `${process.env.PUBLIC_URL}/images/userman.svg`, gender: 'male', spouseId: 2, childrenIds: [3, 5, 7] },
  { id: 2, name: 'Trần Thị Tâm', birthYear: 1942, avatarUrl: `${process.env.PUBLIC_URL}/images/userwoman.png`, gender: 'female' },
  
  // Đời 2: Các con của Cụ An
  { id: 3, name: 'Nguyễn Hoàng Bảo', birthYear: 1965, avatarUrl: `${process.env.PUBLIC_URL}/images/userman.svg`, gender: 'male', spouseId: 4, childrenIds: [8, 11] },
  { id: 4, name: 'Lê Thu Cúc', birthYear: 1968, avatarUrl: `${process.env.PUBLIC_URL}/images/userwoman.png`, gender: 'female' },
  
  { id: 5, name: 'Nguyễn Hoàng Dũng', birthYear: 1968,avatarUrl: `${process.env.PUBLIC_URL}/images/userman.svg`, gender: 'male', spouseId: 6, childrenIds: [13, 15] },
  { id: 6, name: 'Vũ Ngọc Mai', birthYear: 1970, avatarUrl: `${process.env.PUBLIC_URL}/images/userwoman.png`, gender: 'female' },
  
  { id: 7, name: 'Nguyễn Thị Lan', birthYear: 1972,avatarUrl: `${process.env.PUBLIC_URL}/images/userwoman.png`, gender: 'female' },
  
  // Đời 3: Các cháu của Cụ An
  { id: 8, name: 'Nguyễn Hoàng Minh', birthYear: 1990, avatarUrl: `${process.env.PUBLIC_URL}/images/userman.svg`, gender: 'male', spouseId: 9, childrenIds: [10, 12] },
  { id: 9, name: 'Hoàng Thảo Ly', birthYear: 1992, avatarUrl: `${process.env.PUBLIC_URL}/images/userwoman.png`, gender: 'female' },
  
  { id: 11, name: 'Nguyễn Thị Kim Anh', birthYear: 1994, avatarUrl: `${process.env.PUBLIC_URL}/images/userwoman.png`, gender: 'female' },
  
  { id: 13, name: 'Nguyễn Hoàng Long', birthYear: 1995, avatarUrl: `${process.env.PUBLIC_URL}/images/userman.svg`, gender: 'male', spouseId: 14, childrenIds: [17] },
  { id: 14, name: 'Phạm Kiều Trinh', birthYear: 1996, avatarUrl: `${process.env.PUBLIC_URL}/images/userwoman.png`, gender: 'female' },
  
  { id: 15, name: 'Nguyễn Hoàng Nam', birthYear: 1998, avatarUrl: `${process.env.PUBLIC_URL}/images/userman.svg`, gender: 'male', spouseId: 16, childrenIds: [] },
  { id: 16, name: 'Đặng Thùy Linh', birthYear: 1999, avatarUrl: `${process.env.PUBLIC_URL}/images/userwoman.png`, gender: 'female' },
  
  // Đời 4: Các chắt của Cụ An
  { id: 10, name: 'Nguyễn Hoàng Gia Huy', birthYear: 2020, avatarUrl: `${process.env.PUBLIC_URL}/images/userman.svg`, gender: 'male' },
  { id: 12, name: 'Nguyễn Ngọc Hà', birthYear: 2022, avatarUrl: `${process.env.PUBLIC_URL}/images/userwoman.png`, gender: 'female' },
  { id: 17, name: 'Nguyễn Hoàng Quân', birthYear: 2024, avatarUrl: `${process.env.PUBLIC_URL}/images/userman.svg`, gender: 'male' },
];

// Các hàm xử lý logic không thay đổi
const findPerson = (id) => familyData.find(p => p.id === id);

const Member = ({ person }) => (
  <div className={`member ${person.gender}`}>
    <img src={person.avatarUrl} alt={person.name} className="member-avatar" />
    <div className="member-name">{person.name}</div>
    <div className="member-birth-year">{person.birthYear}</div>
  </div>
);

const RenderNode = ({ personId }) => {
  const person = findPerson(personId);
  if (!person) return null;

  const children = person.gender === 'male' ? person.childrenIds || [] : [];
  const spouse = person.spouseId ? findPerson(person.spouseId) : null;

  return (
    <li key={person.id}>
      {spouse ? (
        <div className="couple">
          <Member person={person} />
          <Member person={spouse} />
        </div>
      ) : (
        <Member person={person} />
      )}
      
      {children.length > 0 && (
        <ul>
          {children.map(childId => <RenderNode key={childId} personId={childId} />)}
        </ul>
      )}
    </li>
  );
};

const FamilyTree = () => {
  const rootPersonId = 1;
  return (
    <div className="family-tree-container">
     
      <div className="tree">
         <h1>Cây Gia Phả Dòng Họ Nguyễn Hoàng</h1>
        <ul>
          <RenderNode personId={rootPersonId} />
        </ul>
      </div>
    </div>
  );
};

export default FamilyTree;