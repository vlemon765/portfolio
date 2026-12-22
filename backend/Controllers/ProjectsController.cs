
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PortfolioAPI.Data;
using PortfolioAPI.Models;

namespace PortfolioAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProjectsController : ControllerBase
{
    private readonly PortfolioDbContext _context;

    public ProjectsController(PortfolioDbContext context)
    {
        _context = context;
    }

    // GET: api/projects
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Projects>>> GetProjects()
    {
        return await _context.Projects.ToListAsync();
    }

    // GET: api/projects/id
    [HttpGet("{id}")]
    public async Task<ActionResult<Projects>> GetProject(int id)
    {
        var project = await _context.Projects.FindAsync(id);

        if (project == null)
            return NotFound();

        return project;
    }

    // POST: api/projects
    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<ActionResult<Projects>> CreateProject(Projects project)
    {
        _context.Projects.Add(project);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetProject), new { id = project.Id }, project);
    }

    // PUT: api/projects/id
    [Authorize(Roles = "Admin")]
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateProject(int id, Projects project)
    {
        if (id != project.Id)
            return BadRequest();

        var existingProject = await _context.Projects.FindAsync(id);
        if (existingProject == null)
            return NotFound();

        existingProject.Name = project.Name;
        existingProject.Description = project.Description;
        existingProject.Skills = project.Skills;
        existingProject.GithubUrl = project.GithubUrl;

        await _context.SaveChangesAsync();
        return NoContent();
    }

    // DELETE: api/projects/id
    [Authorize(Roles = "Admin")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteProject(int id)
    {
        var project = await _context.Projects.FindAsync(id);
        if (project == null)
            return NotFound();

        _context.Projects.Remove(project);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
