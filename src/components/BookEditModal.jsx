import React, { useState, useEffect } from 'react';

const BookEditModal = ({ book, onUpdate, onClose }) => {
  const [editedBook, setEditedBook] = useState(null);

  useEffect(() => {
    // book prop이 변경될 때마다 내부 상태를 초기화
    if (book) {
      setEditedBook({
        title: book.title || '',
        author: book.author || '',
        isbn: book.isbn || '',
        price: book.price || '',
        publishDate: book.publishDate || '',
        detailRequest: {
          publisher: book.detailResponse?.publisher || '',
          pageCount: book.detailResponse?.pageCount || '',
          coverImageUrl: book.detailResponse?.coverImageUrl || '',
          description: book.detailResponse?.description || '',
          edition: book.detailResponse?.edition || '',
          language: book.detailResponse?.language || '',
        }
      });
    }
  }, [book]);

  if (!book || !editedBook) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedBook(prev => ({ ...prev, [name]: value }));
  };

  const handleDetailChange = (e) => {
    const { name, value } = e.target;
    setEditedBook(prev => ({
      ...prev,
      detailRequest: { ...prev.detailRequest, [name]: value }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(book.id, editedBook);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>도서 정보 수정</h2>
        <form onSubmit={handleSubmit} className="book-form">
          <input name="title" value={editedBook.title} onChange={handleChange} placeholder="제목" required />
          <input name="author" value={editedBook.author} onChange={handleChange} placeholder="저자" required />
          <input name="isbn" value={editedBook.isbn} onChange={handleChange} placeholder="ISBN" required />
          <input name="price" type="number" value={editedBook.price} onChange={handleChange} placeholder="가격" />
          <input name="publishDate" type="date" value={editedBook.publishDate} onChange={handleChange} />
          
          <input name="publisher" value={editedBook.detailRequest.publisher} onChange={handleDetailChange} placeholder="출판사" />
          <input name="pageCount" type="number" value={editedBook.detailRequest.pageCount} onChange={handleDetailChange} placeholder="페이지 수" />
          <input name="coverImageUrl" value={editedBook.detailRequest.coverImageUrl} onChange={handleDetailChange} placeholder="표지 이미지 URL" />
          <textarea name="description" value={editedBook.detailRequest.description} onChange={handleDetailChange} placeholder="설명" />
          <input name="edition" value={editedBook.detailRequest.edition} onChange={handleDetailChange} placeholder="에디션" />
          <input name="language" value={editedBook.detailRequest.language} onChange={handleDetailChange} placeholder="언어" />

          <div className="modal-actions">
            <button type="submit">수정 완료</button>
            <button type="button" onClick={onClose}>취소</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookEditModal;