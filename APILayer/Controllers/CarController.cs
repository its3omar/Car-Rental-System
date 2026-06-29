using Microsoft.AspNetCore.Mvc;
using MyApp.BuisnessLogicLayer.Services;

namespace MyApp.API.Controllers
{
    [ApiController]
    [Route("api/cars")]
    public class CarController : ControllerBase
    {
        private readonly CarService _carService;

        public CarController(CarService carService)
        {
            _carService = carService;
        }

        // GET api/cars
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var cars = await Task.Run(() => _carService.GetAllCars());
            return Ok(cars);
        }

        // GET api/cars/{id}
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await Task.Run(() => _carService.GetCarById(id));
            if (!result.Success)
                return NotFound(new { message = result.Message });
            return Ok(result.Data);
        }

        // POST api/cars
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateCarRequest request)
        {
            var result = await Task.Run(() =>
                _carService.CreateCar(request.Name, request.ModelYear, request.LicensePlate,
                                      request.CurrentFuel, request.CategoryId));

            if (!result.Success)
                return BadRequest(new { message = result.Message });

            return CreatedAtAction(nameof(GetById), new { id = result.Data }, new { id = result.Data });
        }

        // PATCH api/cars/{id}/fuel
        // Tops up the fuel level of a specific car by the given amount.
        [HttpPatch("{id:int}/fuel")]
        public async Task<IActionResult> UpdateFuel(int id, [FromBody] UpdateFuelRequest request)
        {
            var result = await Task.Run(() => _carService.UpdateFuelLevel(id, request.AddedFuel));

            if (!result.Success)
            {
                if (result.Message.Contains("not found", StringComparison.OrdinalIgnoreCase))
                    return NotFound(new { message = result.Message });
                return BadRequest(new { message = result.Message });
            }

            return NoContent();
        }

        // POST api/cars/{id}/rent
        // Marks a specific car as rented; called internally via ContractService
        // but exposed here for direct status management (e.g. admin override).
        [HttpPost("{id:int}/rent")]
        public async Task<IActionResult> Rent(int id)
        {
            var result = await Task.Run(() => _carService.Rent(id));

            if (!result.Success)
            {
                if (result.Message.Contains("not found", StringComparison.OrdinalIgnoreCase))
                    return NotFound(new { message = result.Message });
                return BadRequest(new { message = result.Message });
            }

            return Ok(new { message = "Car marked as rented." });
        }

        // DELETE api/cars/{id}
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await Task.Run(() => _carService.DeleteCar(id));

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
    public record CreateCarRequest(string Name, int ModelYear, string LicensePlate,
                                   decimal CurrentFuel, int CategoryId);
    public record UpdateFuelRequest(decimal AddedFuel);
}
