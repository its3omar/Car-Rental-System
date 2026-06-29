using Microsoft.AspNetCore.Mvc;
using MyApp.BuisnessLogicLayer.Services;

namespace MyApp.API.Controllers
{
    [ApiController]
    [Route("api/accounts")]
    public class AccountController : ControllerBase
    {
        private readonly AccountService _accountService;

        public AccountController(AccountService accountService)
        {
            _accountService = accountService;
        }

        // GET api/accounts
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var accounts = await Task.Run(() => _accountService.GetAllAccounts());
            return Ok(accounts);
        }

        // GET api/accounts/{id}
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await Task.Run(() => _accountService.GetAccountById(id));
            if (!result.Success)
                return NotFound(new { message = result.Message });
            return Ok(result.Data);
        }

        // POST api/accounts/register
        // Creates a new account with email + password. Returns the new account ID.
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest request)
        {
            var result = await Task.Run(() =>
                _accountService.CreateAccount(request.Email, request.Password, request.PasswordConfirm));

            if (!result.Success)
                return BadRequest(new { message = result.Message });

            return CreatedAtAction(nameof(GetById), new { id = result.Data }, new { id = result.Data });
        }

        // POST api/accounts/login
        // Authenticates with email + password. Returns the account ID on success.
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            var result = await Task.Run(() =>
                _accountService.Login(request.Email, request.Password));

            if (!result.Success)
                return Unauthorized(new { message = result.Message });

            return Ok(new { accountId = result.Data });
        }

        // PUT api/accounts/{id}/password
        // Updates the password for an account after verifying the old password.
        [HttpPut("{id:int}/password")]
        public async Task<IActionResult> UpdatePassword(int id, [FromBody] UpdatePasswordRequest request)
        {
            var result = await Task.Run(() =>
                _accountService.UpatePassword(id, request.OldPassword, request.NewPassword));

            if (!result.Success)
                return BadRequest(new { message = result.Message });

            return NoContent();
        }

        // DELETE api/accounts/{id}
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await Task.Run(() => _accountService.DeleteAccount(id));

            if (!result.Success)
            {
                if (result.Message.Contains("not found", StringComparison.OrdinalIgnoreCase))
                    return NotFound(new { message = result.Message });
                return BadRequest(new { message = result.Message });
            }

            return NoContent();
        }
    }

    // ── Request DTOs ──────────────────────────────────────────────────────────
    public record RegisterRequest(string Email, string Password, string PasswordConfirm);
    public record LoginRequest(string Email, string Password);
    public record UpdatePasswordRequest(string OldPassword, string NewPassword);
}
