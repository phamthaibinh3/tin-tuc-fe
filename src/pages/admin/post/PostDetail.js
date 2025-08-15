import React, { useEffect, useState } from 'react';
import './PostDetail.scss';
import { useNavigate, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import Header from '../../../component/Header';
import { createComment, deleteComment, getComment, getDetailPostService, getPost, getPostCategory, updateComment } from '../../../services/userService';
import { toast } from 'react-toastify';
import NewsList from '../../../component/NewsList';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate()

  const [post, setPost] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingContent, setEditingContent] = useState('');
  const [userInfo, setUserInfo] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([])

  useEffect(() => {
    fetchPostDetail();
    fetchComment();
    const userInfoString = localStorage.getItem("userInfo");
    setUserInfo(userInfoString ? JSON.parse(userInfoString) : null);
  }, [id]);

  useEffect(() => {
    if (post?.categoryId) {
      fetchPostCategory();
    }
  }, [post?.categoryId]);

  const fetchPostDetail = async () => {
    let res = await getDetailPostService(id);
    if (res && res.errCode === 0) {
      setPost(res.data);
    }
  };

  const fetchComment = async () => {
    let res = await getComment(id);
    if (res && res.errCode === 0) {
      setComments(res.data);
    }
  };

  const fetchPostCategory = async () => {
    let res = await getPostCategory({
      categoryId: post.categoryId
    })
    if (res && res.errCode === 0) {
      setRelatedPosts(res.data)
    }
  };

  const handleAddComment = async () => {
    const userInfoString = localStorage.getItem('userInfo');
    const userInfo = userInfoString ? JSON.parse(userInfoString) : null;
    let res = await createComment({
      content: newComment,
      postId: id,
      userId: userInfo.id,
    });
    if (res && res.errCode === 0) {
      toast.success('Tạo bình luận thành công');
      setNewComment('');
      fetchComment();
    } else {
      toast.error(res.errMessage);
    }
  };

  const handleEditComment = (index) => {
    setEditingIndex(index);
    setEditingContent(comments[index].content);
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditingContent('');
  };

  const handleSaveEdit = async (cmt) => {
    let res = await updateComment({
      id: cmt.id,
      content: editingContent,
      userId: userInfo.id
    });
    if (res && res.errCode === 0) {
      toast.success('Cập nhật bình luận thành công');
      fetchComment();
      setEditingIndex(null);
      setEditingContent('');
    } else {
      toast.error(res.errMessage);
    }
  };

  const handleDeleteComment = async (cmt) => {
    let res = await deleteComment({
      id: cmt.id,
      userId: userInfo.id
    });
    if (res && res.errCode === 0) {
      toast.success('Xoá bình luận thành công');
      fetchComment();
    } else {
      toast.error(res.errMessage);
    }
  };

  const handleDeltailPost = (post) => {
    navigate(`/system/post-detail/${post}`);
  }

  if (!post) {
    return <div className="loading">Đang tải bài viết...</div>;
  }

  return (
    <>
      <Header />
      <div className="post-detail-container">
        <div className="post-main">
          <h1 className="post-title">{post.title}</h1>

          <div className="post-meta">
            <span>Thể loại: <strong>{post.categoryData.valueVi}</strong></span>
            <span> | Ngày đăng: {new Date(post.createdAt).toLocaleDateString()}</span>
          </div>

          <div className="post-content">
            <ReactMarkdown>{post.contentMarkdown}</ReactMarkdown>
          </div>

          <div className="comment-section">
            <h3>Bình luận</h3>
            <div className="comment-input">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Nhập bình luận của bạn..."
              />
              <button onClick={handleAddComment}>Gửi</button>
            </div>
            <div className="comment-list mt-6 space-y-6">
              {comments.length === 0 ? (
                <p className="text-gray-500 italic text-sm">Chưa có bình luận nào. Hãy là người đầu tiên bình luận nhé!</p>
              ) : (
                <ul className="space-y-4">
                  {comments.map((cmt, index) => (
                    <li key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm">
                      <p className="font-semibold text-blue-700 mb-2">{cmt.userId}:</p>

                      {editingIndex === index ? (
                        <>
                          <textarea
                            value={editingContent}
                            onChange={(e) => setEditingContent(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
                          />
                          <div className="flex gap-3 mt-3">
                            <button
                              onClick={() => handleSaveEdit(cmt)}
                              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                            >
                              Lưu
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400 transition"
                            >
                              Hủy
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <p className="text-gray-700 whitespace-pre-line">{cmt.content}</p>
                          <div className="flex gap-4 mt-3 text-sm">
                            {userInfo?.id === cmt.userId && (
                              <>
                                <button
                                  onClick={() => handleEditComment(index)}
                                  className="text-blue-600 hover:underline transition"
                                >
                                  Sửa
                                </button>
                                <button
                                  onClick={() => handleDeleteComment(cmt)}
                                  className="text-red-500 hover:underline transition"
                                >
                                  Xóa
                                </button>
                              </>
                            )}
                          </div>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="related-posts">
          <h3>Bài viết liên quan</h3>
          <ul>
            <div className="flex flex-col gap-4">
              {relatedPosts.map((item) => (
                <div onClick={() => handleDeltailPost(item.id)} key={item.id} className="flex items-start gap-3 cursor-pointer">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-14 object-cover rounded-md"
                  />
                  <div>
                    <h4 className="text-sm font-medium hover:text-cyan-600">
                      {item.title}
                    </h4>
                    <div className="text-xs text-gray-400 mt-1">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ul>
        </div>
      </div>
    </>
  );
};

export default PostDetail;