using LMS.Data;
using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace LMS.Controllers
{
    [Route("api/Auth")]
    [ApiController]

    public class EmplyoyeeLoginController : ControllerBase
    {
        private readonly AppDbContext _context;
        public EmplyoyeeLoginController(AppDbContext context)
        {
            _context = context;
        }
        [HttpPost("ELogin")]
        public IActionResult ELogin([FromBody] Emplyoyeelogin eusername)
        {
            var employee = _context.Employees.FirstOrDefault(e => e.EUsername == eusername.EUsername && e.EEmail == eusername.EEmail);
            if (employee == null)
            {
                return Unauthorized("Invalid employee username or email.");
            }
            return Ok("Employee login successful.");
        }
    }

}
