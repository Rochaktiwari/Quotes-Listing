import React from 'react';

const Header = ({ totalQuotes, onSearch, defaultQuery }) => {
  return (
    <header className="app-header">
      <div className="header-content">
        <h1 className="app-title">QuoteVerse</h1>
        <p className="subtitle">Discover inspiration from {totalQuotes} quotes</p>
        
        <form className="search-container" onSubmit={onSearch}>
          <input
            type="text"
            name="query"
            defaultValue={defaultQuery}
            placeholder="Search by author, tags or content..."
            className="search-input"
          />
          <button type="submit" className="search-button">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>
        </form>
      </div>
    </header>
  );
};

export default Header;
