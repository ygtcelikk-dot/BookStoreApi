using BookstoreApi.Models;

namespace BookstoreApi.Services
{
    public interface IBookService
    {
        List<Book> GetAllBooks();
        Book? GetById(int id);
        void AddBook(Book book);
        void UpdateBook(Book book);
        void DeleteBook(int id);
    }
}
