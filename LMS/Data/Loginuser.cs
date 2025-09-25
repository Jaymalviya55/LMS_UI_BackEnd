using System.ComponentModel.DataAnnotations;

namespace LMS.Data;

    public class Loginuser
{
    [Key]
  
    public string Username { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
}

