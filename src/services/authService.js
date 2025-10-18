// src/services/authService.js

// Giả lập dữ liệu người dùng trên "server"
const FAKE_USERS = {
  admin: { password: '123', role: 'admin', name: 'Quản trị viên', avatar: 'https://i.pravatar.cc/150?u=admin' },
  user: { password: '123', role: 'user', name: 'Hoàng Văn A', avatar: 'https://i.pravatar.cc/150?u=user' },
};

export const authService = {
  login: async (username, password) => {
    // Giả lập độ trễ mạng
    await new Promise(resolve => setTimeout(resolve, 500));

    const user = FAKE_USERS[username];
    if (user && user.password === password) {
      // Đăng nhập thành công, trả về thông tin người dùng (trừ mật khẩu)
      const { password, ...userData } = user;
      const userToReturn = { ...userData, username };
      
      // Lưu thông tin người dùng vào localStorage để duy trì đăng nhập
      localStorage.setItem('user', JSON.stringify(userToReturn));
      return userToReturn;
    } else {
      // Đăng nhập thất bại
      throw new Error('Tên đăng nhập hoặc mật khẩu không chính xác.');
    }
  },

  logout: () => {
    // Xóa thông tin người dùng khỏi localStorage
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    // Lấy thông tin người dùng từ localStorage
    const userStr = localStorage.getItem('user');
    try {
      if (userStr) return JSON.parse(userStr);
    } catch (e) {
      console.error("Failed to parse user from localStorage", e);
      return null;
    }
    return null;
  },
};