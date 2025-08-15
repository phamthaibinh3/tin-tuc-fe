import React from 'react'
import './CategoryFilter.scss'

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }) => {

  return (
    <div className="category-filter">
      <div className="container">
        <div className="category-filter__list">
          <button
            className={`category-filter__item ${activeCategory === 'all' ? 'category-filter__item--active' : ''}`}
            onClick={() => onCategoryChange('all')}
          >
            Tất cả
          </button>
          {categories.map(category => (
            <button
              key={category.id || category.keyMap || category.valueVi || category.valueEn || category}
              className={`category-filter__item ${activeCategory === (category.id || category.keyMap || category.valueVi || category.valueEn || category) ? 'category-filter__item--active' : ''}`}
              onClick={() => onCategoryChange(category.keyMap)}
            >
              {category.valueVi || category.valueEn || category.name || category}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CategoryFilter
