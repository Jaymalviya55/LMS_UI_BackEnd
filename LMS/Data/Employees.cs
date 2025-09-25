using System.ComponentModel.DataAnnotations;

namespace LMS.Data;

public class Employees

{
    [Key]
    public string EUsername { get; set; } = string.Empty;

    public string EEmail { get; set; } = string.Empty;

    public string EPhone { get; set; } = string.Empty;

    public string EPassword { get; set; } = string.Empty;
}
