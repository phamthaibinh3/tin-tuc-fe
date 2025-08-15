import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import components và pages
import Header from './component/Header';
import { Footer } from './component/Footer';
import NewsCard from './component/NewsCard';
import NewsList from './component/NewsList';
import Homepage from './pages/homepage/Homepage';
import { getAllUser } from './services/userService';
import Login from './pages/auth/Login';
import AdminHome from './pages/admin/AdminHome';
import { TableAllUser } from './pages/admin/TableAllUser';
import { ToastContainer } from 'react-toastify';
import { TablePost } from './pages/admin/post/TablePost';
import CreatePost from './pages/admin/post/CreatePost';
import PostDetail from './pages/admin/post/PostDetail';
import { Posted } from './pages/admin/post/Posted';
import EditPost from './pages/admin/post/EditPost';
import { PostBrowse } from './pages/admin/post/PostBrowse';
import RegisterPage from './pages/auth/RegisterPage';
import CategoryPage from './component/CategoryPage';
import FindPost from './component/FindPost';
import ChinhSach from './pages/admin/Intro/ChinhSach';
import DieuKhoanSuDung from './pages/admin/Intro/DieuKhoanSuDung';
import LandingPage from './pages/admin/Intro/LandingPage';
// Tiện ích check role

function App() {

  let [userList, setUserList] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await getAllUser();
        if (res && res.errCode === 0) {
          setUserList(res.data)
        }
      } catch (error) {
        console.error('Lỗi lấy bài viết:', error);
      }
    };

    fetchPosts();
  }, []);

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminHome />} />
          <Route path="/system/user-manage" element={<TableAllUser />} />
          <Route path="/system/manage-post" element={<TablePost />} />
          <Route path="/system/create-post" element={<CreatePost />} />
          <Route path="/system/post-detail/:id" element={<PostDetail />} />
          <Route path="/system/manage-posted/:id" element={<Posted />} />
          <Route path="/system/edit-post/:id" element={<EditPost />} />
          <Route path="/system/browse-post/:id" element={<PostBrowse/>} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/register" element={<RegisterPage/>} />
          <Route path="/search" element={<FindPost/>} />
          <Route path="/gioithieu" element={<LandingPage/>} />
          <Route path="/chinhSach" element={<ChinhSach/>} />
          <Route path="/dieuKhoan" element={<DieuKhoanSuDung/>} />

        </Routes>
      </Router>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
}

export default App;
