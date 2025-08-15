import React, { useState, useMemo, useEffect } from 'react'
import LoadingSpinner from '../pages/LoadingSpinner/LoadingSpinner'
import NewsCard from '../pages/NewsCard/NewsCard'
import SearchBar from '../pages/SearchBar/SearchBar'
import './NewsSection.scss'
import { getPostLimitService } from '../services/userService'

const NewsSection = ({ activeCategory }) => {
    const [searchTerm, setSearchTerm] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [visibleCount, setVisibleCount] = useState(6)
    const [listPost, setListPost] = useState([])

    useEffect(() => {
        fetchTopPosts()
    }, [])

    const fetchTopPosts = async () => {
        try {
            const res = await getPostLimitService(50)
            if (res?.errCode === 0) {
                setListPost(res.data)
            }
        } catch (error) {
            console.error("Lỗi khi lấy danh sách bài viết:", error)
        }
    }

    const filteredNews = useMemo(() => {
        let filtered = listPost

        if (activeCategory && activeCategory !== 'all') {
            filtered = filtered.filter(article => {
                return String(article.categoryId) === String(activeCategory)
            })
        }

        if (searchTerm) {
            filtered = filtered.filter(article =>
                (article.title && article.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (article.contentMarkdown && article.contentMarkdown.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (article.excerpt && article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()))
            )
        }

        return filtered
    }, [listPost, activeCategory, searchTerm])

    const visibleNews = filteredNews.slice(0, visibleCount)

    const handleSearch = (term) => {
        setSearchTerm(term)
        setVisibleCount(6)
    }

    const handleLoadMore = () => {
        setIsLoading(true)
        setTimeout(() => {
            setVisibleCount(prev => prev + 6)
            setIsLoading(false)
        }, 1000)
    }

    return (
        <section className="news-section">
            <div className="news-section__header">
                <h2>Tin tức mới nhất</h2>
                <p>Cập nhật những thông tin quan trọng nhất trong ngày</p>
                <SearchBar onSearch={handleSearch} />
            </div>

            {visibleNews.length === 0 ? (
                <div className="news-section__no-results">
                    <p>Không tìm thấy tin tức phù hợp</p>
                </div>
            ) : (
                <>
                    <div className={`news-section__grid ${visibleNews.length === 1 ? 'single-post' : ''}`}>
                        {visibleNews.map(article => (
                            <NewsCard
                                key={article.id}
                                article={article}
                            />
                        ))}
                    </div>

                    {isLoading && <LoadingSpinner />}

                    {visibleCount < filteredNews.length && !isLoading && (
                        <div className="news-section__load-more">
                            <button className="btn btn--primary" onClick={handleLoadMore}>
                                Xem thêm tin tức
                            </button>
                        </div>
                    )}
                </>
            )}
        </section>
    )
}

export default NewsSection
