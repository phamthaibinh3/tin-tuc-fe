import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../../services/userService';
import { toast } from 'react-toastify';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [errMessage, setErrMessage] = useState('');

  const handleLogin = async () => {
    setErrMessage('');
    try {
      const res = await login(email, password);
      if (res && res.errCode === 0) {
        localStorage.setItem('userInfo', JSON.stringify(res.user));
        toast.success('Đăng nhập thành công!');
        navigate('/');
      } else {
        setErrMessage(res.message || 'Đăng nhập thất bại');
      }
    } catch (err) {
      setErrMessage('Lỗi kết nối máy chủ');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-blue-100 to-indigo-200">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6 text-indigo-600">Đăng nhập</h2>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Email:</label>
          <input
            type="email"
            className="mt-1 block w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
            placeholder="Nhập email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Mật khẩu:</label>
          <div className="relative">
            <input
              type={isShowPassword ? 'text' : 'password'}
              className="mt-1 block w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            />
            <button
              type="button"
              onClick={() => setIsShowPassword(!isShowPassword)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-500"
            >
              <i className={`fas ${isShowPassword ? 'fa-eye-slash' : 'fa-eye'}`} />
            </button>
          </div>
        </div>

        {errMessage && <p className="text-red-500 text-sm mb-4">{errMessage}</p>}

        <button
          onClick={handleLogin}
          className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Đăng nhập
        </button>

        <div className="mt-4 text-sm text-center text-gray-600">
          <p>Chưa có tài khoản?{" "}
            <span
              className="text-indigo-500 cursor-pointer font-medium hover:underline"
              onClick={() => navigate('/register')}
            >
              Đăng ký ngay
            </span>
          </p>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <i className="fab fa-google text-2xl text-red-500 cursor-pointer" />
          <i className="fab fa-facebook-f text-2xl text-blue-600 cursor-pointer" />
        </div>
      </div>
    </div>
  );
}

export default Login;
