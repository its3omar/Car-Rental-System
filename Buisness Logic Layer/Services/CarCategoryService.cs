
namespace MyApp.BuisnessLogicLayer.Services
{
    public class CarCategoryService
    {
        CarCategoryRepo _carCategoryRepo;
        public CarCategoryService(CarCategoryRepo carCategoryRepo) {
            _carCategoryRepo = carCategoryRepo;
        }
        public List<CarCategory> GetAllCategories()
        {
            return _carCategoryRepo.GetAll().ToList();
        }
        public ResultOf<int> GetCarCategoryById(int id) {
            CarCategory? carCategory = _carCategoryRepo.GetById(id);
            if (carCategory == null)
            {
                return ResultOf<int>.Fail("Car not found");
            }
            return ResultOf<int>.Ok(carCategory.Id);
        }

        public Result UpdateCategoryDailyPrice(int CategoryId, decimal newDailyRate)
        {
            CarCategory? carCategory = _carCategoryRepo.GetById(CategoryId);
            if (carCategory == null)
            {
                return Result.Fail("Category not found");
            }
            carCategory.DailyRate = newDailyRate;
            return ResultOf<CarCategory>.Ok(carCategory);
        }

        public decimal GetCategoryDailyPrice(int categoryId)
        {
            return _carCategoryRepo.GetDailyPrice(categoryId);
        }
        public decimal GetCategoryDepositeAmount(int categoryId)
        { 
        return _carCategoryRepo.GetDepositeAmount(categoryId);
        }
        

    }
}
