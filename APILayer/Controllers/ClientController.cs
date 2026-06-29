using Microsoft.AspNetCore.Mvc;
using MyApp.BuisnessLogicLayer.Services;

namespace MyApp.API.Controllers
{
    [ApiController]
    [Route("api/clients")]
    public class ClientController : ControllerBase
    {
        private readonly ClientService _clientService;

        public ClientController(ClientService clientService)
        {
            _clientService = clientService;
        }

        // GET api/clients
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var clients = await Task.Run(() => _clientService.GetAllClients());
            return Ok(clients);
        }

        // GET api/clients/{id}
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await Task.Run(() => _clientService.GetClientById(id));
            if (!result.Success)
                return NotFound(new { message = result.Message });
            return Ok(new { id = result.Data });
        }

        // GET api/clients/by-account/{accountId}
        // Resolves the client profile linked to a given account ID.
        // Useful after login when you only have the account ID and need the client's profile.
        [HttpGet("by-account/{accountId:int}")]
        public async Task<IActionResult> GetByAccountId(int accountId)
        {
            var result = await Task.Run(() => _clientService.GetClientByAccountId(accountId));
            if (!result.Success)
                return NotFound(new { message = result.Message });
            return Ok(result.Data);
        }

        // GET api/clients/{id}/can-rent
        // Validates whether a client is eligible to rent a car (active license, not deleted).
        // Front-end can call this before presenting the rental form.
        [HttpGet("{id:int}/can-rent")]
        public async Task<IActionResult> CanRent(int id)
        {
            var result = await Task.Run(() => _clientService.canClientRentCar(id));
            if (!result.Success)
                return BadRequest(new { message = result.Message });
            return Ok(new { eligible = true });
        }

        // POST api/clients
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateClientRequest request)
        {
            var result = await Task.Run(() =>
                _clientService.CreateClient(request.Name, request.AccountId, request.Address,
                                            request.DriverLicenseNumber, request.LicenseExpiry));

            if (!result.Success)
                return BadRequest(new { message = result.Message });

            return CreatedAtAction(nameof(GetById), new { id = result.Data }, new { id = result.Data });
        }

        // PATCH api/clients/{id}/name
        [HttpPatch("{id:int}/name")]
        public async Task<IActionResult> UpdateName(int id, [FromBody] UpdateNameRequest request)
        {
            var result = await Task.Run(() => _clientService.UpdateClientName(id, request.NewName));

            if (!result.Success)
            {
                if (result.Message.Contains("not exist", StringComparison.OrdinalIgnoreCase))
                    return NotFound(new { message = result.Message });
                return BadRequest(new { message = result.Message });
            }

            return NoContent();
        }

        // PATCH api/clients/{id}/address
        [HttpPatch("{id:int}/address")]
        public async Task<IActionResult> UpdateAddress(int id, [FromBody] UpdateAddressRequest request)
        {
            var result = await Task.Run(() => _clientService.UpdateClientAddress(id, request.NewAddress));

            if (!result.Success)
            {
                if (result.Message.Contains("not exist", StringComparison.OrdinalIgnoreCase))
                    return NotFound(new { message = result.Message });
                return BadRequest(new { message = result.Message });
            }

            return NoContent();
        }

        // PATCH api/clients/{id}/license-number
        [HttpPatch("{id:int}/license-number")]
        public async Task<IActionResult> UpdateLicenseNumber(int id, [FromBody] UpdateLicenseNumberRequest request)
        {
            var result = await Task.Run(() => _clientService.UpdateClientLicenseNumber(id, request.NewLicenseNumber));

            if (!result.Success)
            {
                if (result.Message.Contains("not exist", StringComparison.OrdinalIgnoreCase))
                    return NotFound(new { message = result.Message });
                return BadRequest(new { message = result.Message });
            }

            return NoContent();
        }

        // PATCH api/clients/{id}/license-expiry
        [HttpPatch("{id:int}/license-expiry")]
        public async Task<IActionResult> UpdateLicenseExpiry(int id, [FromBody] UpdateLicenseExpiryRequest request)
        {
            var result = await Task.Run(() =>
                _clientService.UpdateClientLicenseExpireDate(id, request.NewExpiryDate));

            if (!result.Success)
            {
                if (result.Message.Contains("not exist", StringComparison.OrdinalIgnoreCase))
                    return NotFound(new { message = result.Message });
                return BadRequest(new { message = result.Message });
            }

            return NoContent();
        }

        // DELETE api/clients/{id}
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await Task.Run(() => _clientService.DeleteClient(id));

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
    public record CreateClientRequest(string Name, int AccountId, string Address,
                                      string DriverLicenseNumber, DateOnly LicenseExpiry);
    public record UpdateNameRequest(string NewName);
    public record UpdateAddressRequest(string NewAddress);
    public record UpdateLicenseNumberRequest(string NewLicenseNumber);
    public record UpdateLicenseExpiryRequest(DateOnly NewExpiryDate);
}
