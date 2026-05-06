import React from 'react';

const QuoteCard = ({ content, author, tags }) => {
  return (
    <article className="quote-card">
      <div className="quote-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="currentColor" opacity="0.1"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9125 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9125 8 14.017 7.10457 14.017 6V3C14.017 2.44772 14.4647 2 15.017 2H21.017C21.5693 2 22.017 2.44772 22.017 3V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM2.017 21L2.017 18C2.017 16.8954 2.91243 16 4.017 16H7.017C7.56928 16 8.017 15.5523 8.017 15V9C8.017 8.44772 7.56928 8 7.017 8H4.017C2.91243 8 2.017 7.10457 2.017 6V3C2.017 2.44772 2.46472 2 3.017 2H9.017C9.56928 2 10.017 2.44772 10.017 3V15C10.017 18.3137 7.33072 21 4.017 21H2.017Z" /></svg>
      </div>
      <blockquote className="quote-text">
        "{content}"
      </blockquote>
      <div className="quote-footer">
        <cite className="quote-author">— {author}</cite>
        <div className="quote-tags">
          {tags && tags.map((tag, index) => (
            <span key={index} className="tag">#{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default QuoteCard;
