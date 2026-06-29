
namespace MyApp.Entities
{
    public enum CatygoryTypes { Economy,Sedan,SUV,Luxury}
    public class CarCategory
    {
        public int Id { get; set; }
        public CatygoryTypes Catygory { get; set; }
        public decimal DailyRate { get; set; }
        public decimal DepositeAmount {  get; set; }
        public ICollection<Car> Cars { get; set; } = new List<Car>();
    }
}
