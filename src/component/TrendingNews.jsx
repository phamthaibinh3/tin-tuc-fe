import React, { useEffect, useState } from 'react'
import './TrendingNews.scss'
import { getViewPostLimit } from '../services/userService'
import { useNavigate } from 'react-router-dom'

const TrendingNews = () => {
  const [listPostTrending, setListPostTrending] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    fetchViewLimit()
  },[])

  const fetchViewLimit = async () => {
    let res = await getViewPostLimit()
    if (res && res.errCode === 0) {
      setListPostTrending(res.data)
    }
  }

  const handleDeltailPost = (post) => {
        navigate(`/system/post-detail/${post}`);
    }

  return (
    <aside className="trending-news">
      <h3 className="trending-news__title">🔥 Tin nổi bật</h3>
      <div className="trending-news__list">
        {listPostTrending.map((news, index) => (
          <article onClick={() => handleDeltailPost(news.id)} key={news.id} className="trending-news__item">
            <div className="trending-news__rank">{index + 1}</div>
            <div className="trending-news__content">
              <h4 className="trending-news__item-title">{news.title}</h4>
              <span className="trending-news__views">👁 {news.view} lượt xem</span>
            </div>
          </article>
        ))}
      </div>
    </aside>
  )
}

export default TrendingNews
