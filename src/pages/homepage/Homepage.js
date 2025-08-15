import React, { useEffect, useState } from "react";
import NewsCard from "../../component/NewsCard";
import NewsList from "../../component/NewsList";
import Header from "../../component/Header";
import Hero from "../../component/Hero";
import CategoryFilter from "../../component/CategoryFilter";
import { getAllCodeService } from "../../services/userService";
import NewsSection from "../../component/NewsSection";
import Footer from '../../component/Footer'
import BackToTop from "../../component/BackToTop";
import Newsletter from "../../component/Newsletter";
import TrendingNews from "../../component/TrendingNews";
import './Homepage.scss'

const Homepage = () => {
    const [activeCategory, setActiveCategory] = useState('all')
    // const categories = ['Chính trị', 'Kinh tế', 'Xã hội', 'Thể thao', 'Công nghệ', 'Giải trí']
    const [categories, setCategories] = useState([])
    const handleCategoryChange = (category) => {
        setActiveCategory(category)
    }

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

    return (
        <>
            <Header />
            <main>
                <Hero />
                <CategoryFilter
                    categories={categories}
                    activeCategory={activeCategory}
                    onCategoryChange={handleCategoryChange}
                />
                <div className="main-content">
                    <div className="container">
                        <div className="content-layout">
                            <div className="content-layout__main">
                                <NewsSection activeCategory={activeCategory} />
                            </div>
                            <div className="content-layout__sidebar">
                                <TrendingNews />
                            </div>
                        </div>
                    </div>
                </div>
                <Newsletter />
            </main>
            <Footer />
            <BackToTop />
        </>

    );
};

export default Homepage;
