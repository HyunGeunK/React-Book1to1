import React, { useState } from 'react';

const BookForm = ({ onAddBook }) => {
  const [book, setBook] = useState({
    title: '', author: '', isbn: '', price: '', publishDate: '',
    detailRequest: {
      publisher: '', pageCount: '', coverImageUrl: '', description: '', edition: '', language: ''
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook(prev => ({ ...prev, [name]: value }));
  };

  const handleDetailChange = (e) => {
    const { name, value } = e.target;
    setBook(prev => ({
      ...prev,
      detailRequest: { ...prev.detailRequest, [name]: value }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: 유효성 검사
    onAddBook(book);
    // 폼 초기화
    setBook({
      title: '', author: '', isbn: '', price: '', publishDate: '',
      detailRequest: {
        publisher: '', pageCount: '', coverImageUrl: '', description: '', edition: '', language: ''
      }
    });
  };

  return (
    <div className="form-container">
      <h2>도서 등록</h2>
      <form onSubmit={handleSubmit} className="book-form">
        {/* 기본 정보 */}
        <input name="title" value={book.title} onChange={handleChange} placeholder="제목" required />
        <input name="author" value={book.author} onChange={handleChange} placeholder="저자" required />
        <input name="isbn" value={book.isbn} onChange={handleChange} placeholder="ISBN" required />
        <input name="price" type="number" value={book.price} onChange={handleChange} placeholder="가격" />
        <input name="publishDate" type="date" value={book.publishDate} onChange={handleChange} />
        {/* 상세 정보 */}
        <input name="publisher" value={book.detailRequest.publisher} onChange={handleDetailChange} placeholder="출판사" />
        <input name="pageCount" type="number" value={book.detailRequest.pageCount} onChange={handleDetailChange} placeholder="페이지 수" />
        <input name="coverImageUrl" value={book.detailRequest.coverImageUrl} onChange={handleDetailChange} placeholder="표지 이미지 URL" />
        <textarea name="description" value={book.detailRequest.description} onChange={handleDetailChange} placeholder="설명" />
        <input name="edition" value={book.detailRequest.edition} onChange={handleDetailChange} placeholder="에디션" />
        <input name="language" value={book.detailRequest.language} onChange={handleDetailChange} placeholder="언어" />

        <button type="submit">등록</button>
      </form>
    </div>
  );
};

export default BookForm;