
namespace MyApp.BuisnessLogicLayer.Services
{
    public class EmployeeService
    {
        private EmployeeRepo _employeeRepo;
        public EmployeeService(EmployeeRepo employeeRepo)
        {
            _employeeRepo = employeeRepo;
        }
        public ResultOf<int> GetEmployeeById(int id)
        {
            Employee? employee = _employeeRepo.GetById(id);
            if (employee == null)
            {
                return ResultOf<int>.Fail("Employee not found");
            }
            if (employee.isDeleted)
            {
                return ResultOf<int>.Fail("Employee has been deleted");
            }
            return ResultOf<int>.Ok(employee.Id);
        }
        private Employee CreateOneObject(string name, int accountId)
        {
            Employee employee = new Employee();
            employee.Name = name;
            employee.AccountId = accountId;
            return employee;
        }
        private Result IsValidName(string name)
        {
            if (name == null || name.Length <= 2)
            {
                return Result.Fail("the name is invalid");
            }
            return Result.Ok();
        }
        public ResultOf<int> CreateEmployee(string name, int accountId)
        {
            Result r = IsValidName(name);
            if (!r.Success)
            {
                return ResultOf<int>.Fail(r.Message);
            }
            Employee employee = CreateOneObject(name, accountId);
            if (_employeeRepo.Add(employee))
            {
                return ResultOf<int>.Ok(employee.Id);
            }
            return ResultOf<int>.Fail("Sorry, Unknown error occured");

        }
        public Result UpdateEmployeeName(int id, string name)
        {
            Result result = IsValidName(name);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            Employee? employee = _employeeRepo.GetById(id);
            if (employee == null)
            {
                return Result.Fail("employee not found");
            }

            if (_employeeRepo.UpdateName(employee))
            {
                return Result.Ok();
            }
            return Result.Fail("Sorry, Unknown error occured");
        }
        public ResultOf<Employee> GetEmployeeFromAccountId(int accountId)
        {

            Employee? employee = _employeeRepo.GetByAccountId(accountId);
            if (employee == null)
            {
                return ResultOf<Employee>.Fail("No Employee for this Account");
            }
            return ResultOf<Employee>.Ok(employee);
        }
        public Result canEmployeeSignContract(int employeeId)
        {
            Employee? employee = _employeeRepo.GetById(employeeId);
            if (employee == null)
            {
                return Result.Fail("Employee not found");
            }
            if (employee.isDeleted)
            {
                return Result.Fail("employee account has been deleted ! ");
            }
            return Result.Ok();
        }
    }
}