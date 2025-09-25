using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using LMS.Data;

namespace LMS.Data;


public sealed class AppDbContext(DbContextOptions options) : DbContext(options)

{
   public DbSet<Register> Register { get; set; }

    public DbSet<Employees> Employees { get; set; }

    public DbSet<BOOKS> BOOKS { get; set; }
}