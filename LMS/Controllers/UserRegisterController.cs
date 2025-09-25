using Microsoft.AspNetCore.Mvc;
using LMS.Data;


// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace LMS.Controllers
{
    [Route("api/Auth")]
    [ApiController]
    public class UserRegisterController : ControllerBase
    {
       private readonly AppDbContext _context;
        public UserRegisterController(AppDbContext context)
        {
            _context = context;
        }
        [HttpPost("Register")]
        public IActionResult Register([FromBody] Register register)
        {
            var existingUser = _context.Register.FirstOrDefault(u => u.Username == register.Username || u.Email == register.Email);
            if (existingUser != null)
            {
                return Conflict("Username or email already exists.");
            }
            _context.Register.Add(register);
            _context.SaveChanges();
            return Ok("Registration successful.");
        }
    }
}
