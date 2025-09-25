using LMS.Data;
using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace LMS.Controllers
{
    [Route("api/Auth")]
    [ApiController]
    public class EmployeesController : ControllerBase
    {
        public AppDbContext _context;

        public EmployeesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("ERegister")]

        public IActionResult ERegister([FromBody] Employees employees)
        {
            var existingEmployee = _context.Employees.FirstOrDefault(e => e.EUsername == employees.EUsername || e.EEmail == employees.EEmail);
            if (existingEmployee != null)
            {
                return Conflict("Employee name or email already exists.");
            }
            _context.Employees.Add(employees);
            _context.SaveChanges();
            return Ok("Employee registration successful.");
        }



    }
}
