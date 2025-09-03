import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

import BookTable from './BookTable';
import BookSearch from './BookSearch';
import BookForm from './BookForm';
import BookDetailModal from './BookDetailModal';
import BookEditModal from './BookEditModal';
import LoadingSpinner from './common/LoadingSpinner';
import MessageContainer from './common/MessageContainer';
import './BookManager.css';

const BookManager = () => {
  const API_URL = import.meta.env.VITE_API_URL;

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [detailModalBook, setDetailModalBook] = useState(null);
  const [editModalBook, setEditModalBook] = useState(null);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const fetchBooks = useCallback(async (searchType = 'all', keyword = '') => {
    setLoading(true);
    try {
      let url = `${API_URL}/books`;
      if (searchType !== 'all' && keyword) {
        url = `${API_URL}/books/search?type=${searchType}&keyword=${keyword}`;
      }
      const response = await axios.get(url);
      setBooks(response.data);
    } catch (error) {
      showMessage('도서 목록을 불러오는 데 실패했습니다.', 'error');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleAddBook = async (bookData) => {
    setLoading(true);
    try {
      await axios.post(`${API_URL}/books`, bookData);
      showMessage('새로운 도서가 성공적으로 등록되었습니다.');
      fetchBooks();
    } catch (error) {
      showMessage('도서 등록에 실패했습니다.', 'error');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateBook = async (bookId, bookData) => {
    setLoading(true);
    try {
      await axios.put(`${API_URL}/books/${bookId}`, bookData);
      showMessage('도서 정보가 성공적으로 수정되었습니다.');
      setEditModalBook(null);
      fetchBooks();
    } catch (error) {
      showMessage('도서 수정에 실패했습니다.', 'error');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBook = async (bookId) => {
    if (!window.confirm('정말로 이 책을 삭제하시겠습니까?')) return;
    setLoading(true);
    try {
      await axios.delete(`${API_URL}/books/${bookId}`);
      showMessage('도서가 삭제되었습니다.');
      fetchBooks();
    } catch (error) {
      showMessage('도서 삭제에 실패했습니다.', 'error');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleShowDetail = async (bookId) => {
    setLoading(true);
    try {
        const response = await axios.get(`${API_URL}/books/${bookId}`);
        setDetailModalBook(response.data);
    } catch (error) {
        showMessage('도서 상세 정보를 불러오는 데 실패했습니다.', 'error');
        console.error(error);
    } finally {
        setLoading(false);
    }
  };

  const handleShowEdit = async (bookId) => {
    setLoading(true);
    try {
        const response = await axios.get(`${API_URL}/books/${bookId}`);
        setEditModalBook(response.data);
    } catch (error) {
        showMessage('수정할 도서 정보를 불러오는 데 실패했습니다.', 'error');
        console.error(error);
    } finally {
        setLoading(false);
    }
  };


  return (
    <div className="book-manager">
      <h1>도서 관리 시스템 (React)</h1>
      {loading && <LoadingSpinner />}
      {message && <MessageContainer message={message.text} type={message.type} />}
      
      <BookForm onAddBook={handleAddBook} />
      <hr />
      <BookSearch onSearch={fetchBooks} />
      <BookTable 
        books={books} 
        onDetail={handleShowDetail} 
        onEdit={handleShowEdit}
        onDelete={handleDeleteBook}
      />
      
      {detailModalBook && (
        <BookDetailModal 
          book={detailModalBook} 
          onClose={() => setDetailModalBook(null)} 
        />
      )}
      {editModalBook && (
        <BookEditModal 
          book={editModalBook}
          onUpdate={handleUpdateBook}
          onClose={() => setEditModalBook(null)}
        />
      )}
    </div>
  );
};

export default BookManager;