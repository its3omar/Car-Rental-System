
namespace MyApp.BuisnessLogicLayer.Services
{
    public class CarService
    {
        private readonly CarRepo _carRepo;

        public CarService(CarRepo carRepo)
        {
            _carRepo = carRepo;

        }
        public List<Car> GetAllCars()
        {
            return _carRepo.GetAll().ToList();
        }
        public ResultOf<Car> GetCarById(int id)
        {
            Car? car = _carRepo.GetById(id);
            if (car == null)
            {
                return ResultOf<Car>.Fail("Car not found");
            }
            return ResultOf<Car>.Ok(car);
        }
        private Result IsValidName(string name)
        {
            if (string.IsNullOrWhiteSpace(name))
            {
                return Result.Fail("The name must be exist!");
            }
            if (name.Length <= 2)
            {
                return Result.Fail("Invalid name");
            }
            return Result.Ok();
        }
        private Result IsValidModelYear(int modelYear)
        {
            if (modelYear < 1950 || modelYear > DateTime.Now.Year)
            {
                return Result.Fail("invalid model");
            }
            return Result.Ok();

        }
        private Result IsValidLicensePlate(string licensePlate)
        {
            if (string.IsNullOrWhiteSpace(licensePlate) || licensePlate.Length != 6)
            {
                return Result.Fail("Invalid License plate");
            }
            return Result.Ok();
        }
        private Result IsValidFuelLevel(decimal fuelLevel)
        {
            if (fuelLevel < 0 || fuelLevel > 50)
            {
                return Result.Fail("Invalid fuel level");
            }
            return Result.Ok();
        }
        private Result CheckCarRequirements(string name, int modelYear, string licensePlate, decimal currentFuel, int CategoryId)
        {
            Result result = IsValidName(name);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            result = IsValidModelYear(modelYear);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            result = IsValidLicensePlate(licensePlate);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            result = IsValidFuelLevel(currentFuel);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            return Result.Ok();
        }
        private Car CreateOneObject(string name, int modelYear, string licensePlate, decimal currentFuel, int CategoryId)
        {
            Car car = new Car();
            car.Name = name;
            car.ModelYear = modelYear;
            car.LicensePlate = licensePlate;
            car.CategoryId = CategoryId;
            car.CurrentFuel = currentFuel;
            return car;
        }
        public ResultOf<int> CreateCar(string name, int modelYear, string licensePlate, decimal currentFuel, int CategoryId)
        {
            Result result = CheckCarRequirements(name, modelYear, licensePlate, currentFuel, CategoryId);

            if (!result.Success)
            {
                return ResultOf<int>.Fail(result.Message);
            }
            Car car = CreateOneObject(name, modelYear, licensePlate, currentFuel, CategoryId);

            if (_carRepo.Add(car))
                return ResultOf<int>.Ok(car.Id);
            return ResultOf<int>.Fail("Sorry, Unknown erreor occured");


        }

        public Result UpdateFuelLevel(int CarId, decimal AddedFuel) {
            Car? car = _carRepo.GetById(CarId);
            if (car == null)
            {
                return Result.Fail("car not found");
            }
            if (car.Status == CarStatus.Rented)
            {
                return Result.Fail("the car is rented");
            }
            if (IsValidFuelLevel(car.CurrentFuel + AddedFuel).Success)
            {
                if (_carRepo.UpdateFuelLevel(car))
                {
                    return Result.Ok();
                }
            }
            return Result.Fail("Unknown error occured");
        }

        public Result DeleteCar(int CarId)
        {
            Car? car = _carRepo.GetById(CarId);
            if (car == null)
            {
                return Result.Fail("car not found");
            }
            if (car.Status == CarStatus.Rented)
            {
                return Result.Fail("The car is rented! ");
            }
            if (_carRepo.Delete(car))
            {
                return Result.Ok();
            }
            return Result.Fail("Sorry, unknown error occured");
        }

        private Result isCarAvailableToRent(Car car)
        {
            
            if (car == null)
            {
                return Result.Fail("car not found");
            }
            if (car.Status == CarStatus.Rented || car.Status == CarStatus.UnderMaintenance)
            {
                return Result.Fail("this car is un available currently");
            }
            if (car.CurrentFuel == 0)
            {
                return Result.Fail("the car is under manitenance");
            }
            return Result.Ok();

        }
        public Result Rent(int carId)
        {
            Car? car = _carRepo.GetById(carId);
            if (car == null)
            {
                return Result.Fail("car not found");
            }
            Result r = isCarAvailableToRent(car);
            if (!r.Success)
            {
                return Result.Fail(r.Message);
            }
            if (!_carRepo.MarkASRented(car)) { 
            return Result.Fail();
            }
            return Result.Ok();

        }
    }
}
