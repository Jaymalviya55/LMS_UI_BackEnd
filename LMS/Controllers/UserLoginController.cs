using LMS.Data;
using Microsoft.AspNetCore.Mvc;


// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace LMS.Controllers
{
    [Route("api/Auth")]
    [ApiController]
    public class UserLoginController : ControllerBase
    {
        private readonly AppDbContext _context;
        public UserLoginController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("Login")]

        public IActionResult Login([FromBody] Loginuser username)
        {
            var user = _context.Register.FirstOrDefault(u => u.Username == username.Username && u.Email == username.Email);
            if (user == null)
            {
                return Unauthorized("Invalid username or email.");
            }
            return Ok("Login successful.");
        }

    }
}   