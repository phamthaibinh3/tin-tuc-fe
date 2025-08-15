import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPostsByCategory } from '../services/userService'; // bạn tự tạo API này sau
import Header from '../component/Header';
import './CategoryPage.scss';

const CategoryPage = () => {
    const { categoryId } = useParams();
    const [posts, setPosts] = useState([]);

    const navigate = useNavigate()

    useEffect(() => {
        const fetchPosts = async () => {
            const res = await getPostsByCategory(categoryId);
            console.log('check res: ', res);

            if (res && res.errCode === 0) {
                setPosts(res.data);
            }
        };
        fetchPosts();
    }, [categoryId]);

    const handleDeltailPost = (post) => {
        navigate(`/system/post-detail/${post}`);
    }

    console.log('check post: ',posts);
    

    return (
        <>
            <Header />
            <div className="category-page-container">
                <h2 className="category-title">Bài viết thuộc danh mục "{categoryId}"</h2>
                <div className="post-list " >
                    {posts.map((post) => (
                        <div key={post.id} className="post-card cursor-pointer" onClick={() => handleDeltailPost(post.id)}>
                            {post.image && (
                                <img src={post.image} alt={post.title} className="post-image" />
                            )}
                            <h3>{post.title}</h3>
                            <p>{post.description || 'Không có mô tả'}</p>
                            <a href={`/post/${post.id}`}>Xem chi tiết</a>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default CategoryPage;
