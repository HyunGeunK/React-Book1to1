import React, { useState } from 'react';

const BookSearch = ({ onSearch }) => {
  const [searchType, setSearchType] = useState('title');
  const [keyword, setKeyword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchType, keyword);
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit}>
        <select value={searchType} onChange={(e) => setSearchType(e.target.value)}>
          <option value="title">제목</option>
          <option value="author">저자</option>
          <option value="publisher">출판사</option>
        </select>
        <input
          type="text"
          placeholder="검색어를 입력하세요"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button type="submit">검색</button>
        <button type="button" onClick={() => onSearch('all', '')}>전체 목록</button>
      </form>
    </div>
  );
};

export default BookSearch;