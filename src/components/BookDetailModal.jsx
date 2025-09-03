import React from 'react';

const BookDetailModal = ({ book, onClose }) => {
  if (!book) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{book.title}</h2>
        {book.detailResponse?.coverImageUrl && (
          <img src={book.detailResponse.coverImageUrl} alt={book.title} className="cover-image" />
        )}
        <p><strong>저자:</strong> {book.author}</p>
        <p><strong>ISBN:</strong> {book.isbn}</p>
        <p><strong>가격:</strong> {book.price?.toLocaleString()}원</p>
        <p><strong>출판일:</strong> {book.publishDate}</p>
        <p><strong>출판사:</strong> {book.detailResponse?.publisher}</p>
        <p><strong>페이지 수:</strong> {book.detailResponse?.pageCount}</p>
        <p><strong>에디션:</strong> {book.detailResponse?.edition}</p>
        <p><strong>언어:</strong> {book.detailResponse?.language}</p>
        <p><strong>설명:</strong> {book.detailResponse?.description}</p>
        <button onClick={onClose}>닫기</button>
      </div>
    </div>
  );
};

export default BookDetailModal;