using BookstoreApi.Data;
using BookstoreApi.Models;
using BookstoreApi.Repositories;

namespace BookstoreApi.Repository
{
    public class EfBookRepository : IBookRepository
    {
        private readonly BookstoreDbContext _context;

        public EfBookRepository(BookstoreDbContext context)
        {
            _context = context;
        }

        public List<Book> GetAllBooks()
        {
            return _context.Books.ToList();
        }

        public Book? GetById(int id)
        {
            return _context.Books.Find(id);
        }

        public void AddBook(Book book)
        {
            _context.Books.Add(book);
            _context.SaveChanges();
        }

        public void UpdateBook(Book book)
        {
            var existingBook = _context.Books.Find(book.Id);
            if (existingBook != null)
            {
                existingBook.BookName = book.BookName;
                existingBook.Author = book.Author;
                existingBook.Category = book.Category;
                existingBook.Price = book.Price;
                existingBook.PublishYear = book.PublishYear;

                _context.SaveChanges();
            }
        }

        public void DeleteBook(int id)
        {
            var existingBook = _context.Books.Find(id);
            if (existingBook != null)
            {
                _context.Books.Remove(existingBook);
                _context.SaveChanges();
            }
        }
    }
}