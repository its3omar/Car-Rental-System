using Microsoft.AspNetCore.Mvc;
using MyApp.BuisnessLogicLayer.Services;

namespace MyApp.API.Controllers
{
    [ApiController]
    [Route("api/car-categories")]
    public class CarCategoryController : ControllerBase
    {
        private readonly CarCategoryService _carCategoryService;

        public CarCategoryController(CarCategoryService carCategoryService)
        {
            _carCategoryService = carCategoryService;
        }

        // GET api/car-categories
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var categories = await Task.Run(() => _carCategoryService.GetAllCategories());
            return Ok(categories);
        }

        // GET api/car-categories/{id}
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await Task.Run(() => _carCategoryService.GetCarCategoryById(id));
            if (!result.Success)
                return NotFound(new { message = result.Message });
            return Ok(new { id = result.Data });
        }

        // GET api/car-categories/{id}/daily-price
        // Returns the current daily rental rate for a specific category.
        [HttpGet("{id:int}/daily-price")]
        public async Task<IActionResult> GetDailyPrice(int id)
        {
            var price = await Task.Run(() => _carCategoryService.GetCategoryDailyPrice(id));
            return Ok(new { categoryId = id, dailyPrice = price });
        }

        // GET api/car-categories/{id}/deposit
        // Returns the deposit amount required when renting a car in this category.
        [HttpGet("{id:int}/deposit")]
        public async Task<IActionResult> GetDepositAmount(int id)
        {
            var deposit = await Task.Run(() => _carCategoryService.GetCategoryDepositeAmount(id));
            return Ok(new { categoryId = id, depositAmount = deposit });
        }

        // PATCH api/car-categories/{id}/daily-price
        // Updates the daily rental rate for a category.
        [HttpPatch("{id:int}/daily-price")]
        public async Task<IActionResult> UpdateDailyPrice(int id, [FromBody] UpdateDailyPriceRequest request)
        {
            var result = await Task.Run(() =>
                _carCategoryService.UpdateCategoryDailyPrice(id, request.NewDailyRate));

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
    public record UpdateDailyPriceRequest(decimal NewDailyRate);
}
