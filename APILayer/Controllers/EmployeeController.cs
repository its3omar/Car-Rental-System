using Microsoft.AspNetCore.Mvc;
using MyApp.BuisnessLogicLayer.Services;

namespace MyApp.API.Controllers
{
    [ApiController]
    [Route("api/employees")]
    public class EmployeeController : ControllerBase
    {
        private readonly EmployeeService _employeeService;

        public EmployeeController(EmployeeService employeeService)
        {
            _employeeService = employeeService;
        }

        // GET api/employees/{id}
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await Task.Run(() => _employeeService.GetEmployeeById(id));
            if (!result.Success)
                return NotFound(new { message = result.Message });
            return Ok(new { id = result.Data });
        }

        // GET api/employees/by-account/{accountId}
        // Resolves the employee profile linked to a given account ID.
        // Useful after login when you only have the account ID.
        [HttpGet("by-account/{accountId:int}")]
        public async Task<IActionResult> GetByAccountId(int accountId)
        {
            var result = await Task.Run(() => _employeeService.GetEmployeeFromAccountId(accountId));
            if (!result.Success)
                return NotFound(new { message = result.Message });
            return Ok(result.Data);
        }

        // GET api/employees/{id}/can-sign
        // Checks whether an employee is active and allowed to sign rental contracts.
        // Front-end can call this before presenting the contract form.
        [HttpGet("{id:int}/can-sign")]
        public async Task<IActionResult> CanSign(int id)
        {
            var result = await Task.Run(() => _employeeService.canEmployeeSignContract(id));
            if (!result.Success)
                return BadRequest(new { message = result.Message });
            return Ok(new { eligible = true });
        }

        // POST api/employees
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateEmployeeRequest request)
        {
            var result = await Task.Run(() =>
                _employeeService.CreateEmployee(request.Name, request.AccountId));

            if (!result.Success)
                return BadRequest(new { message = result.Message });

            return CreatedAtAction(nameof(GetById), new { id = result.Data }, new { id = result.Data });
        }

        // PATCH api/employees/{id}/name
        [HttpPatch("{id:int}/name")]
        public async Task<IActionResult> UpdateName(int id, [FromBody] UpdateEmployeeNameRequest request)
        {
            var result = await Task.Run(() => _employeeService.UpdateEmployeeName(id, request.NewName));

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
    public record CreateEmployeeRequest(string Name, int AccountId);
    public record UpdateEmployeeNameRequest(string NewName);
}
