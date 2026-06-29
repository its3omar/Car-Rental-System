using Microsoft.AspNetCore.Mvc;
using MyApp.BuisnessLogicLayer.Services;

namespace MyApp.API.Controllers
{
    [ApiController]
    [Route("api/contracts")]
    public class ContractController : ControllerBase
    {
        private readonly ContractService _contractService;

        public ContractController(ContractService contractService)
        {
            _contractService = contractService;
        }

        // GET api/contracts
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var contracts = await Task.Run(() => _contractService.GetAllContracts());
            return Ok(contracts);
        }

        // GET api/contracts/{id}
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await Task.Run(() => _contractService.GetContractById(id));
            if (!result.Success)
                return NotFound(new { message = result.Message });
            return Ok(new { id = result.Data });
        }

        // POST api/contracts
        // Creates a rental contract. Internally validates the client, employee,
        // and car availability; marks the car as rented; and generates the
        // rental-payment and deposit invoices automatically.
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateContractRequest request)
        {
            var result = await Task.Run(() =>
                _contractService.CreateContract(
                    request.StartDate, request.EndDate,
                    request.ClientId, request.EmployeeId,
                    request.CarId, request.CarCategoryId));

            if (!result.Success)
                return BadRequest(new { message = result.Message });

            return CreatedAtAction(nameof(GetById),
                new { id = result.Data.Id },
                result.Data);
        }
    }

    // ── Request DTOs ──────────────────────────────────────────────────────────
    public record CreateContractRequest(
        DateOnly StartDate,
        DateOnly EndDate,
        int ClientId,
        int EmployeeId,
        int CarId,
        int CarCategoryId);
}
