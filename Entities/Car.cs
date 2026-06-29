
namespace MyApp.Entities
{

    public enum CarStatus { Available,Rented,UnderMaintenance}
    public class Car
    {
        public int Id { get; set; }
        public string LicensePlate {  get; set; }
        public string Name { get; set; }
        public int ModelYear {  get; set; }
        public decimal CurrentFuel { get; set; }
        public int CategoryId {  get; set; }
        public CarStatus Status { get; set; }=CarStatus.Available;
    }
}
