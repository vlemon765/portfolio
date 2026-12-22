using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PortfolioAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AdminController(IConfiguration configuration) : ControllerBase
{
    [AllowAnonymous]
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        var configuredPassword = configuration["Admin:Password"];
        if (string.IsNullOrWhiteSpace(configuredPassword))
        {
            return Problem(
                statusCode: StatusCodes.Status503ServiceUnavailable,
                title: "Admin access is not configured.",
                detail: "Set the Admin:Password configuration value before using the admin page.");
        }

        if (string.IsNullOrWhiteSpace(request.Password))
            return Unauthorized();

        var providedHash = SHA256.HashData(Encoding.UTF8.GetBytes(request.Password));
        var configuredHash = SHA256.HashData(Encoding.UTF8.GetBytes(configuredPassword));
        if (!CryptographicOperations.FixedTimeEquals(providedHash, configuredHash))
            return Unauthorized();

        var identity = new ClaimsIdentity(
            [
                new Claim(ClaimTypes.Name, "admin"),
                new Claim(ClaimTypes.Role, "Admin")
            ],
            CookieAuthenticationDefaults.AuthenticationScheme);

        await HttpContext.SignInAsync(
            CookieAuthenticationDefaults.AuthenticationScheme,
            new ClaimsPrincipal(identity));

        return NoContent();
    }

    [Authorize(Roles = "Admin")]
    [HttpGet("session")]
    public IActionResult GetSession() => NoContent();

    [Authorize(Roles = "Admin")]
    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        return NoContent();
    }
}

public sealed record LoginRequest(string Password);
