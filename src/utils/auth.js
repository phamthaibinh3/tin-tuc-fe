// Lấy role hiện tại từ localStorage
export const getCurrentUserRole = () => {
  return localStorage.getItem('role') || null;
};

// Lấy token
export const getToken = () => {
  return localStorage.getItem('token') || null;
};

// Lưu thông tin login vào localStorage
export const saveLoginData = (token, role) => {
  localStorage.setItem('token', token);
  localStorage.setItem('role', role);
};

// Xóa thông tin login (khi logout)
export const clearLoginData = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
};

// Kiểm tra đã login chưa
export const isLoggedIn = () => {
  return !!localStorage.getItem('token');
};

// Lấy user info (nếu có lưu user info vào localStorage)
export const getUserInfo = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Lưu user info (khi login xong)
export const saveUserInfo = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

// Xóa user info
export const clearUserInfo = () => {
  localStorage.removeItem('user');
};
