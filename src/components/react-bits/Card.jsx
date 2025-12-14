import React from 'react'

const Card = ({ children, className = '', ...props }) => {
  return (
    <div 
      className={`bg-white rounded-lg shadow-lg p-6 transition-transform hover:scale-105 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
