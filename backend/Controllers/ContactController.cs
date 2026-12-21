
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PortfolioAPI.Data;
using PortfolioAPI.Models;

namespace PortfolioAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactController(PortfolioDbContext context) : ControllerBase
{
    private readonly PortfolioDbContext _context = context;

    // GET: api/contacts
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Contacts>>> GetContacts()
    {
        return await _context.Contacts.ToListAsync();
    }

    // GET: api/contacts/id
    [HttpGet("{id}")]
    public async Task<ActionResult<Contacts>> GetProject(int id)
    {
        var project = await _context.Contacts.FindAsync(id);

        if (project == null)
            return NotFound();

        return project;
    }

    // POST: api/contacts
    [HttpPost]
    public async Task<ActionResult<Contacts>> CreateProject(Contacts contact)
    {
        _context.Contacts.Add(contact);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetProject), new { id = contact.Id }, contact);
    }
}
