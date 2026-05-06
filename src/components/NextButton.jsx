import React from 'react';

const NextButton = ({ onClick, disabled }) => {
  return (
    <button 
      className="nav-button next-button" 
      onClick={onClick} 
      disabled={disabled}
      aria-label="Next quote"
    >
      <span>Next</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
    </button>
  );
};

export default NextButton;
