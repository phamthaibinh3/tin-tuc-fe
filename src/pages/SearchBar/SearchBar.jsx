import React, { useState } from 'react'
import './SearchBar.scss'

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(searchTerm)
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-bar__container">
        <input
          type="text"
          placeholder="Tìm kiếm tin tức..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-bar__input"
        />
        <button type="submit" className="search-bar__button">
          🔍
        </button>
      </div>
    </form>
  )
}

export default SearchBar
