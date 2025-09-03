import React from 'react';

const BookTable = ({ books, onDetail, onEdit, onDelete }) => {
  return (
    <div className="table-container">
      <h2>도서 목록</h2>
      <table>
        <thead>
          <tr>
            <th>제목</th>
            <th>저자</th>
            <th>출판사</th>
            <th>ISBN</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {books.length > 0 ? (
            books.map((book) => (
              <tr key={book.id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.detailResponse?.publisher || 'N/A'}</td>
                <td>{book.isbn}</td>
                <td>
                  <button onClick={() => onDetail(book.id)} className="action-btn">상세</button>
                  <button onClick={() => onEdit(book.id)} className="action-btn edit-btn">수정</button>
                  <button onClick={() => onDelete(book.id)} className="action-btn delete-btn">삭제</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">표시할 도서가 없습니다.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BookTable;