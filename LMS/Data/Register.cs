using System.ComponentModel.DataAnnotations;

namespace LMS.Data;

    public class Register
{
    
    [Key]

    public string Username { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;

    public string Phone { get; set; } = string.Empty;

    public string Password { get; set; } = string.Empty;

    public string Member { get; set; } = string.Empty;
}





