
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.RateLimiting;
using PortfolioAPI.Data;
using PortfolioAPI.Models;

namespace PortfolioAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactController(PortfolioDbContext context) : ControllerBase
{
    private readonly PortfolioDbContext _context = context;

    // GET: api/contacts
    [Authorize(Roles = "Admin")]
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Contacts>>> GetContacts()
    {
        return await _context.Contacts
            .OrderByDescending(contact => contact.Date)
            .ThenByDescending(contact => contact.Id)
            .ToListAsync();
    }

    // GET: api/contacts/id
    [Authorize(Roles = "Admin")]
    [HttpGet("{id}")]
    public async Task<ActionResult<Contacts>> GetContact(int id)
    {
        var contact = await _context.Contacts.FindAsync(id);

        if (contact == null)
            return NotFound();

        return contact;
    }

    // POST: api/contacts
    [AllowAnonymous]
    [EnableRateLimiting("contact-submission")]
    [HttpPost]
    public async Task<IActionResult> SubmitContact(ContactSubmission submission, CancellationToken cancellationToken)
    {
        var contact = new Contacts
        {
            Name = submission.Name.Trim(),
            Email = submission.Email.Trim(),
            Date = DateTime.UtcNow,
            Message = submission.Message.Trim()
        };

        _context.Contacts.Add(contact);
        await _context.SaveChangesAsync(cancellationToken);

        return Ok(new { message = "Thanks for reaching out. Your message has been saved for review." });
    }
}
