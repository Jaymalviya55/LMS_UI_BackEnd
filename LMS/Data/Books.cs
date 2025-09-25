using System.ComponentModel.DataAnnotations;

namespace LMS.Data;

public class BOOKS
{
    [Key]
    public int Bookid { get; set; } 
    public string Bookname { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string Author { get; set; } = string.Empty;
    public string Publisher { get; set; } = string.Empty;
    public string Edition { get; set; } = string.Empty;
    public string ISBN { get; set; } = string.Empty;
    public DateTime PublishedDate { get; set; }
    
}
