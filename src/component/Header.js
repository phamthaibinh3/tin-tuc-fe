import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllCodeService } from '../services/userService';
import './Header.scss';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [categoryList, setCategoryList] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchCategory = async () => {
      const res = await getAllCodeService('CHUYENMUC');
      if (res && res.errCode === 0) {
        setCategoryList(res.data);
      }
    };
    fetchCategory();
  }, []);

  const handleNavigateCategory = (item) => {
    navigate(`/category/${item}`);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="container">
        <div className="header__content">
          <Link to="/" className="flex items-center space-x-2 cursor-pointer no-underline">
            <h1 className="text-2xl font-bold text-orange-600">Ngọc<span className="text-cyan-600">Tiên</span></h1>
            <span className="text-xs text-gray-500">trang thông tin điện tử</span>
          </Link>

          <nav className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}>
            <ul className="header__nav-list hover:cursor-pointer">
              <li><a onClick={() => navigate('/')}>🏠 Trang chủ</a></li>
              <li><Link to="/gioithieu" onClick={scrollToTop}>Giới thiệu</Link></li>
              <li><Link to="/chinhSach" onClick={scrollToTop}>Chính sách</Link></li>
              <li><Link to="/dieuKhoan" onClick={scrollToTop}>Điều khoản</Link></li>
            </ul>
          </nav>

          <div className="header__actions">
            <button className="header__search-btn" aria-label="Search">🔍</button>
            <button
              className="header__menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
