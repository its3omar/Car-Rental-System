

namespace MyApp.BuisnessLogicLayer.Services
{
    public class ContractService
    {
        ContractRepo _contractRepo;
        ClientService _clientService;
        EmployeeService _employeeService;
        CarService _carService;
        InvoiceService _invoiceService;
        CarCategoryService _carCategoryService;
        public ContractService(ContractRepo contractRepo,InvoiceService invoiceService,ClientService clientService, EmployeeService employeeService,CarService carService, CarCategoryService carCategoryService)
        {


            _contractRepo = contractRepo;
            _clientService = clientService;
            _employeeService = employeeService;
            _carService=carService;
            _carCategoryService=carCategoryService;
            _invoiceService = invoiceService;
        }
        public IEnumerable<Contract> GetAllContracts()
        {
            return _contractRepo.GetAll().ToList();
        }
        public ResultOf<int> GetContractById(int id)
        {
            Contract? contract=_contractRepo.GetById(id);
            if (contract == null)
            {

                return ResultOf<int>.Fail("Contract not found");
            }
            if (contract.IsDeleted)
            {
                return ResultOf<int>.Fail("Contract has been deleted");
            }
            return ResultOf<int>.Ok(contract.Id);
        }
        private Result areValidRentalDates(DateOnly startDate, DateOnly endDate)
        {
            if (startDate < DateOnly.FromDateTime(DateTime.Now))
                return Result.Fail("Start date cannot be in the past");

            if (endDate < startDate)
                return Result.Fail("End date cannot be before start date");
            var days = endDate.DayNumber - startDate.DayNumber;

            if (days>180)
                return Result.Fail("Our company restrict rental more than 6 months");
            return Result.Ok();
        }

        
        private Result CheckContractRequirements(DateOnly startDate, DateOnly endDate, int clientId, int employeeId, int carId)
        {
            Result result = areValidRentalDates(startDate, endDate);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            result = _clientService.canClientRentCar(clientId);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            result = _carService.Rent(carId);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            result=_employeeService.canEmployeeSignContract(employeeId);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            return Result.Ok();
        }
        private decimal GetRentalAmount(DateOnly startDate,DateOnly endDate,int carCategoryId)
        {
            decimal dailyPrice  = _carCategoryService.GetCategoryDailyPrice(carCategoryId);
            int NumberOfRentalDays = endDate.DayNumber - startDate.DayNumber;
            decimal RentalPrice = dailyPrice * NumberOfRentalDays;
            return RentalPrice;

        }
        private decimal GetCategoryDepositeAmount(int categoryId)
        {
            return _carCategoryService.GetCategoryDepositeAmount(categoryId);

        }
     

        private Contract CreateOneObject(DateOnly startDate, DateOnly endDate, int clientId, int employeeId, int carId, int carCategoryId)
        {
            Contract contract = new Contract();
            contract.StartDate = startDate;
            contract.EndDate = endDate;
            contract.ClientId = clientId;
            contract.EmployeeId = employeeId;
            contract.CarId = carId;
            contract.CarCategoryId = carCategoryId;
            contract.DepositeAmount = GetCategoryDepositeAmount(carCategoryId);
            contract.RentalAmount=GetRentalAmount(startDate, endDate,carCategoryId);
            contract.Status = ContractStatus.Active;
            contract.SigningDate = DateOnly.FromDateTime(DateTime.Now);
            return contract;
        }
        public ResultOf<Contract> CreateContract(DateOnly startDate, DateOnly endDate, int clientId, int employeeId, int carId,int carCategoryId)
        {
            Result result = CheckContractRequirements(startDate, endDate, clientId, employeeId, carId);
            if (!result.Success)
            {
                return ResultOf<Contract>.Fail(result.Message);
            }
            Contract contract = CreateOneObject(startDate, endDate, clientId, employeeId, carId, carCategoryId);
            if (!_contractRepo.Add(contract))
            {
                return ResultOf<Contract>.Fail("Something went wrong when signing the contract, please try again");

            }
            result = ProccessStartContractPeriod(contract);
            if (!result.Success)
            {
                return ResultOf<Contract>.Fail(result.Message);
            }
                return ResultOf<Contract>.Ok(contract);

        }
        private Result ProccessStartContractPeriod(Contract contract) 
        {
            Result resut = _carService.Rent(contract.CarId);
            if (!resut.Success)
            {
                return Result.Fail(resut.Message);
            }
            if (! _invoiceService.CreateInvoice(contract.RentalAmount, contract.ClientId, contract.Id, InvoiceType.payment, InvoiceReason.RentalPayment).Success)
            {
                return Result.Fail();
            }
            if (!_invoiceService.CreateInvoice(contract.DepositeAmount, contract.ClientId, contract.Id, InvoiceType.payment, InvoiceReason.DepositTaken).Success)
            {
                return Result.Fail();
            }
            return Result.Ok();

        }
      
    }
}
