
namespace MyApp.Entities
{
    public class Client
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Address {  get; set; }
        public int AccountId {  get; set; }
        public string DriverLicenseNumber { get; set; }
        public DateOnly LicenseExpiryDate { get; set; }
        public bool isDeleted { get; set; } = false;



        public ICollection<Contract> Contracts { get; set; } = new List<Contract>();
    }
}
