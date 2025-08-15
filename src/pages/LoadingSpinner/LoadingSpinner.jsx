import React from 'react'
import './LoadingSpinner.scss'

const LoadingSpinner = () => {
  return (
    <div className="loading-spinner">
      <div className="loading-spinner__circle"></div>
      <p>Đang tải...</p>
    </div>
  )
}

export default LoadingSpinner
