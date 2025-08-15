import React from 'react';
import './NewsCard.scss';
import { useNavigate } from 'react-router-dom';

const NewsCard = ({ article }) => {
    const navigate = useNavigate()

    const getPlainText = (markdown) => {
        if (!markdown) return "";
        return markdown
            .replace(/!\[.*?\]\(.*?\)/g, '') // loại bỏ ảnh markdown
            .replace(/\[(.*?)\]\(.*?\)/g, '$1') // giữ lại text trong link
            .replace(/[#_*[\]()`>!-]/g, '') // loại bỏ ký tự markdown phổ biến
            .replace(/\n/g, ' ')
            .trim();
    };

    const handleDeltailPost = (post) => {
        navigate(`/system/post-detail/${post}`);
    }

    return (
        <article className="news-card" >
            <div className="news-card__image">
                <img onClick={() => handleDeltailPost(article.id)} src={article.image} alt={article.title} />
                <div className="news-card__category">
                    {article.categoryData?.valueVi || article.category || article.categoryId}
                </div>
            </div>

            <div className="news-card__content">
                <h3 onClick={() => handleDeltailPost(article.id)} className="news-card__title">{article.title}</h3>
                <p className="news-card__excerpt">
                    {getPlainText(article.contentMarkdown).slice(0, 120) +
                        (article.contentMarkdown?.length > 120 ? '...' : '')}
                </p>

                <div className="news-card__footer">
                    <time className="news-card__date">
                        {article.publishedAt
                            ? new Date(article.publishedAt).toLocaleDateString('vi-VN')
                            : article.createdAt
                                ? new Date(article.createdAt).toLocaleDateString('vi-VN')
                                : ''}
                    </time>
                    <button onClick={() => handleDeltailPost(article.id)} className="news-card__read-more">Đọc thêm</button>
                </div>
            </div>
        </article>
    );
};

export default NewsCard;
