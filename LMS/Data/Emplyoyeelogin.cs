using System.ComponentModel.DataAnnotations;

namespace LMS.Data;

public class Emplyoyeelogin
{
    [Key]

    public string EUsername { get; set; } = string.Empty;

    public string EEmail { get; set; } = string.Empty;
}
