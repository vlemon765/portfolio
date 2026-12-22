using System.ComponentModel.DataAnnotations;

namespace PortfolioAPI.Models;

public sealed class ContactSubmission
{
    [Required]
    public string Name { get; set; } = "";

    [Required]
    [EmailAddress]
    public string Email { get; set; } = "";

    [Required]
    public string Message { get; set; } = "";
}
