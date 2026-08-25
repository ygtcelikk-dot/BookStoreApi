using BookstoreApi.Models;

namespace BookstoreApi.Repositories
{
    public interface IBookRepository
    {
        List<Book> GetAllBooks();
        Book? GetById(int id);
        void AddBook(Book book);
        void UpdateBook(Book book);
        void DeleteBook(int id);
    }
}