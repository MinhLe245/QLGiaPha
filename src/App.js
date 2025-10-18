// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { authService } from './services/authService';

// Import các trang
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminLayout'; // AdminPage là AdminLayout
import UserPage from './pages/UserPage';

// --- PHẦN ĐƯỢC THÊM VÀO ---
import AdminDashboard from './pages/AdminDashboard';
import ManageMembers from './pages/ManageMembers';
import ManageTree from './pages/ManageTree';
import ManageRoles from './pages/ManageRoles';
// --- KẾT THÚC ---

// Import các component chung
import TopBar from './components/TopBar';
import './App.css'; // File App.css của bạn

// Component Bảo vệ Route (Giữ nguyên)
const ProtectedRoute = ({ isAllowed, redirectPath = '/login', children }) => {
  if (!isAllowed) {
    return <Navigate to={redirectPath} replace />;
  }
  return children ? children : <Outlet />;
};

// Layout chính của ứng dụng (Giữ nguyên)
const MainLayout = ({ user, onLogout }) => (
  <div className="app-container">
    <TopBar user={user} onLogout={onLogout} />
    <main className="main-content">
      <Outlet /> 
    </main>
  </div>
);

function App() {
  const currentUser = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    window.location.href = '/login';
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route 
          element={
            <ProtectedRoute isAllowed={!!currentUser}>
              <MainLayout user={currentUser} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        >
          <Route path="/home" element={<UserPage />} />

          {/* --- PHẦN ĐƯỢC MỞ RỘNG --- */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute 
                isAllowed={!!currentUser && currentUser.role === 'admin'} 
                redirectPath="/home"
              >
                <AdminPage />
              </ProtectedRoute>
            } 
          >
            {/* Các trang con được thêm vào đây */}
            <Route index element={<AdminDashboard />} />
            <Route path="members" element={<ManageMembers />} />
            <Route path="tree" element={<ManageTree />} />
            <Route path="roles" element={<ManageRoles />} />
          </Route>
          {/* --- KẾT THÚC --- */}
        </Route>
        
        <Route 
          path="/" 
          element={
            currentUser 
              ? (currentUser.role === 'admin' ? <Navigate to="/admin" /> : <Navigate to="/home" />) 
              : <Navigate to="/login" />
          } 
        />

        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;