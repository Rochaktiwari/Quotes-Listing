import React from 'react';

const PrevButton = ({ onClick, disabled }) => {
  return (
    <button 
      className="nav-button prev-button" 
      onClick={onClick} 
      disabled={disabled}
      aria-label="Previous quote"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      <span>Previous</span>
    </button>
  );
};

export default PrevButton;
