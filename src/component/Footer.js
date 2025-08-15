import React, { useEffect, useState } from 'react'
import './Footer.scss'
import { getAllCodeService } from '../services/userService'
import { Link } from 'react-router-dom'

const Footer = () => {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchAllCodes = async () => {
      try {
        let resGender = await getAllCodeService('CHUYENMUC')
        if (resGender && resGender.errCode === 0) {
          setCategories(resGender.data)
        }
      } catch (error) {
        console.log('Fetch all codes error:', error)
      }
    }
    fetchAllCodes()
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__section">
            <h3>Tin Tức 24h</h3>
            <p>Cập nhật tin tức nhanh chóng và chính xác nhất từ khắp nơi trên thế giới.</p>
            <div className="footer__social">
              <Link to="https://www.facebook.com/tien.ngoc.503" target='_blank' aria-label="Facebook">📘</Link>
              <Link to="https://www.facebook.com/tien.ngoc.503" target='_blank' aria-label="Instagram">📷</Link>
              <Link to="https://www.facebook.com/tien.ngoc.503" target='_blank' aria-label="YouTube">📺</Link>
            </div>
          </div>

          <div className="footer__section">
            <h4>Chuyên mục</h4>
            <ul>
              {categories.map(cat => (
                <li key={cat.id}>
                  <a href={`#category-${cat.id}`} onClick={scrollToTop}>
                    {cat.valueVi}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__section">
            <h4>Thông tin</h4>
            <ul>
              <li><Link to="/gioithieu" onClick={scrollToTop}>Giới thiệu</Link></li>
              <li><Link to="/chinhSach" onClick={scrollToTop}>Chính sách bảo mật</Link></li>
              <li><Link to="/dieuKhoan" onClick={scrollToTop}>Điều khoản sử dụng</Link></li>
            </ul>
          </div>

          <div className="footer__section">
            <h4>Liên hệ</h4>
            <div className="footer__contact">
              <p>📧 ngoctien.hk@gmail.com</p>
              <p>📞 0796782810</p>
              <p>📍 Đà Nẵng, Việt Nam</p>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; 2024 Tin Tức 24h. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
