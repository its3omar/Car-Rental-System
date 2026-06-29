
namespace MyApp.DataAccessLayer.Repositories
{
    public class CarRepo : BaseRepository<Car>
    {
        public CarRepo(AppDbContext context) : base(context)
        {
        }
        public bool UpdateFuelLevel(Car car)
        {
            _context.Attach(car);
            _context.Entry(car).Property(c => c.CurrentFuel).IsModified = true;
            return _context.SaveChanges() > 0;
        }
        
            public bool MarkASRented(Car car)
        {
            _context.Attach(car);
            _context.Entry(car).Property(c => c.Status).IsModified = true;
            return _context.SaveChanges() > 0;
        }

    }
}