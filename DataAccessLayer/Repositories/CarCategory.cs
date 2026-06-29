
namespace MyApp.DataAccessLayer.Repositories
{
    public class CarCategoryRepo : BaseRepository<CarCategory>
    {
        public CarCategoryRepo(AppDbContext context) : base(context)
        {
        }
        public decimal GetDailyPrice(int id)
        {
            return _context.CarCategories.FirstOrDefault(cc => cc.Id==id).DailyRate;
        }
        
        public decimal GetDepositeAmount(int id)
        {
            return _context.CarCategories.FirstOrDefault(cc => cc.Id == id).DepositeAmount;
        }
    }
}