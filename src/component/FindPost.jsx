import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link, useLocation } from 'react-router-dom';
import { getPost, getPostsByCategory } from '../services/userService';
import Header from '../component/Header';
import './FindPost.scss';

const FindPost = () => {
  const [posts, setPosts] = useState([]);
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Lấy từ khóa từ query URL (?q=abc)
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const q = queryParams.get('q') || '';
    setKeyword(q);

    const fetchPosts = async () => {
      const res = await getPost(); // 👈 API lấy tất cả bài viết
      if (res && res.errCode === 0) {
        setPosts(res.data);
      }
    };
    fetchPosts();
  }, [location.search]);

  const handleDeltailPost = (postId) => {
    navigate(`/system/post-detail/${postId}`);
  };

  // 🔍 Lọc bài viết theo tiêu đề
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      <Header />
      <div className="category-page-container">
        <h2 className="category-title">Kết quả tìm kiếm cho "{keyword}"</h2>
        <div className="post-list">
          {filteredPosts.length === 0 ? (
            <p>Không tìm thấy bài viết nào.</p>
          ) : (
            filteredPosts.map((post) => (
              <div key={post.id} className="post-card cursor-pointer" onClick={() => handleDeltailPost(post.id)}>
                {post.image && <img src={post.image} alt={post.title} className="post-image" />}
                <h3>{post.title}</h3>
                <p>{post.description || 'Không có mô tả'}</p>
                <a href={`/post/${post.id}`}>Xem chi tiết</a>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default FindPost;
