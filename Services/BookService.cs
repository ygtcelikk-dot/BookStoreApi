using BookstoreApi.Models;
using BookstoreApi.Repositories;
using System;
using System.Collections.Generic;

namespace BookstoreApi.Services
{
    public class BookService : IBookService
    {
        private readonly IBookRepository _bookRepository;

        public BookService(IBookRepository bookRepository)
        {
            _bookRepository = bookRepository;
        }

        public List<Book> GetAllBooks()
        {
            return _bookRepository.GetAllBooks();
        }

        public Book? GetById(int id)
        {
            return _bookRepository.GetById(id);
        }

        public void AddBook(Book book)
        {
            ValidateBook(book); 
            _bookRepository.AddBook(book);
        }

        public void UpdateBook(Book book)
        {
            ValidateBook(book); 

            var existingBook = _bookRepository.GetById(book.Id);
            if (existingBook == null)
            {
                throw new KeyNotFoundException($"{book.Id} numaralı güncellenecek kitap bulunamadı.");
            }

            _bookRepository.UpdateBook(book);
        }

        public void DeleteBook(int id)
        {
            var existingBook = _bookRepository.GetById(id);
            if (existingBook == null)
            {
                throw new KeyNotFoundException($"{id} numaralı silinecek kitap bulunamadı.");
            }

            _bookRepository.DeleteBook(id);
        }
        private void ValidateBook(Book book)
        {
            if (string.IsNullOrWhiteSpace(book.BookName) || book.BookName.Length < 2)
            {
                throw new ArgumentException("Kitap adı boş bırakılamaz ve en az 2 karakter olmalıdır.");
            }

            if (string.IsNullOrWhiteSpace(book.Author))
            {
                throw new ArgumentException("Yazar adı boş bırakılamaz.");
            }

            if (string.IsNullOrWhiteSpace(book.Category))
            {
                throw new ArgumentException("Kategori boş bırakılamaz.");
            }

            if (book.Price <= 0)
            {
                throw new ArgumentException("Fiyat 0 TL'den büyük olmalıdır.");
            }

            if (book.PublishYear < 1000 || book.PublishYear > DateTime.Now.Year)
            {
                throw new ArgumentException("Geçerli bir yayın yılı giriniz (1000 ile günümüz yılı arasında olmalıdır).");
            }
        }
    }
}