namespace PortfolioAPI.Models;

public class Projects
{
    public int Id { get; set; }

    public string Name { get; set; } = "";

    public string Description { get; set; } = "";

    public string Skills { get; set; } = "";

    public string GithubUrl { get; set; } = "";

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}