
namespace MyApp.Entities
{
    public enum ContractStatus { Active,Completed,Cancelled}
    public class Contract
    {
        public int Id {  get; set; }
        public DateOnly StartDate { get; set; }
        public DateOnly EndDate { get; set; }
        public int ClientId { get; set; }
        public int CarCategoryId {  get; set; }
        public ContractStatus Status { get; set; }
        public int EmployeeId { get; set; }
        public int CarId { get; set; }
        public decimal RentalAmount {  get; set; }
        public decimal DepositeAmount {  get; set; }
        public DateOnly SigningDate {  get; set; }
        public bool IsDeleted { get; set; } = false;

        public ICollection<Invoice> Invoices { get; set; } = new List<Invoice>();
        
    }
}
