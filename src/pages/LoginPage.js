// src/pages/LoginPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
// Import các icon
import { FaUser, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
// Import file CSS mới
import '../styles/LoginPage.css';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // State để ẩn/hiện mật khẩu
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await authService.login(username, password);
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/home');
      }
      window.location.reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <div className="login-header">
          <h2>Chào mừng trở lại!</h2>
          <p>Đăng nhập để tiếp tục</p>
        </div>

        {error && <p className="error-message">{error}</p>}

        <div className="input-group">
          <FaUser className="input-icon" />
          <input
            type="text"
            placeholder="Tên đăng nhập"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoComplete="username"
          />
        </div>

        <div className="input-group">
          <FaLock className="input-icon" />
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
          <span className="password-toggle-icon" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>
        
        <div className="options">
            <button type="button" className="forgot-password-link">Quên mật khẩu?</button>
        </div>

        <button type="submit" className="login-button" disabled={loading}>
          {loading ? 'Đang xử lý...' : 'Đăng Nhập'}
        </button>
        
        <div className="signup-link">
            Chưa có tài khoản? <button type="button" className="signup-link-button">Đăng ký ngay</button>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;