import React, { useEffect, useState } from 'react'
import './Hero.scss'
import { getPostLimitService } from '../services/userService';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const [listPost, setListPost] = useState([]);
    const navigate = useNavigate()

    useEffect(() => {
        fetchTopPosts();
    }, []);

    const fetchTopPosts = async () => {
        try {
            const res = await getPostLimitService(10);
            if (res?.errCode === 0) {
                setListPost(res.data);
            }
        } catch (error) {
            console.error("Lỗi khi lấy danh sách bài viết:", error);
        }
    };

    const handleDeltailPost = (post) => {
        navigate(`/system/post-detail/${post}`);
    }

    // Nếu chưa có dữ liệu thì không render gì cả
    if (!listPost.length) return null;

    const getPlainText = (markdown) => {
        if (!markdown) return "";
        return markdown
            .replace(/!\[.*?\]\(.*?\)/g, '') // loại bỏ ảnh markdown
            .replace(/\[(.*?)\]\(.*?\)/g, '$1') // giữ lại text trong link
            .replace(/[#_*[\]()`>!-]/g, '') // loại bỏ ký tự markdown phổ biến
            .replace(/\n/g, ' ')
            .trim();
    };

    const news = listPost[0];

    return (
        <section className="hero">
            <div className="container">
                <article className="hero__featured">
                    <div className="hero__image">
                        <img src={news.image} alt={news.title} />
                        <div className="hero__category">{news.categoryData.valueVi}</div>
                    </div>
                    <div className="hero__content">
                        <h2 className="hero__title">{news.title}</h2>
                        <p className="hero__excerpt">
                            {getPlainText(news.contentMarkdown).slice(0, 120) +
                                (news.contentMarkdown?.length > 120 ? '...' : '')}
                        </p>
                        <div className="hero__meta">
                            <time className="hero__date">
                                {news.publishedAt
                                    ? new Date(news.publishedAt).toLocaleDateString('vi-VN')
                                    : news.createdAt
                                        ? new Date(news.createdAt).toLocaleDateString('vi-VN')
                                        : ''}
                            </time>
                            <button onClick={() => handleDeltailPost(news.id)} className="hero__read-more">Đọc thêm</button>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    )
}

export default Hero