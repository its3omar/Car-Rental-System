
namespace MyApp.DataAccessLayer.Repositories
{
    public class EmployeeRepo : BaseRepository<Employee>
    {
        public EmployeeRepo(AppDbContext context) : base(context)
        {
        }
        public bool UpdateName(Employee employee)
        {
            _context.Attach(employee);
            _context.Entry(employee).Property(e => e.Name).IsModified = true;
            return _context.SaveChanges() > 0;
        }
        public Employee? GetByAccountId(int id)
        {
            return _context.Employees.FirstOrDefault(e => e.Id == id);
        }
    }
}