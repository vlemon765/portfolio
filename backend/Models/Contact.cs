namespace PortfolioAPI.Models;

public class Contacts
{
    public int Id { get; set; }
    public string Name { get; set; } = "";

    public string Email { get; set; } = "";

    public DateTime Date { get; set; } = DateTime.UtcNow;

    public string Message { get; set; } = "";
}