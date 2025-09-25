using LMS.Data;
using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace LMS.Controllers
{
    [Route("api/Books")]
    [ApiController]
    public class BooksController : ControllerBase
    {
        public AppDbContext _context;

        public BooksController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("AddBook")]

        public IActionResult AddBook([FromBody] BOOKS books)
        {
            var existingBook = _context.BOOKS.FirstOrDefault(b => b.ISBN == books.ISBN);
            if (existingBook != null)
            {
                return Conflict("Book with the same ISBN already exists.");
            }
            _context.BOOKS.Add(books);
            _context.SaveChanges();
            return Ok("Book added successfully.");
        }

        [HttpGet("GetBooks")]

        public IActionResult GetBooks()
        {
            var books = _context.BOOKS.ToList();
            return Ok(books);
        }

        [HttpDelete("DeleteBook/{id}")]

        public IActionResult DeleteBook(int id)
        {
            var book = _context.BOOKS.FirstOrDefault(b => b.Bookid == id);
            if (book == null)
            {
                return NotFound("Book not found.");
            }
            _context.BOOKS.Remove(book);
            _context.SaveChanges();
            return Ok("Book deleted successfully.");
        }

        [HttpPut("UpdateBook/{id}")]

        public IActionResult UpdateBook(int id, [FromBody] BOOKS updatedBook)
        {
            var book = _context.BOOKS.FirstOrDefault(b => b.Bookid == id);
            if (book == null)
            {
                return NotFound("Book not found.");
            }
            // Update book properties
            book.Bookname = updatedBook.Bookname;
            book.Category = updatedBook.Category;
            book.Author = updatedBook.Author;
            book.Publisher = updatedBook.Publisher;
            book.Edition = updatedBook.Edition;
            book.ISBN = updatedBook.ISBN;
            book.PublishedDate = updatedBook.PublishedDate;
            _context.SaveChanges();
            return Ok("Book updated successfully.");
        }

        [HttpGet("SearchBooks")]

        public IActionResult SearchBooks([FromQuery] string query)
        {
            var books = _context.BOOKS
                .Where(b => b.Bookname.Contains(query) || b.Author.Contains(query) || b.Category.Contains(query))
                .ToList();
            return Ok(books);
        }

        [HttpGet("GetBookById/{id}")]

        public IActionResult GetBookById(int id)
        {
            var book = _context.BOOKS.FirstOrDefault(b => b.Bookid == id);
            if (book == null)
            {
                return NotFound("Book not found.");
            }
            return Ok(book);
        }
    }
}
