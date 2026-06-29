
namespace MyApp.Entities
{
    public enum InvoiceType { payment, refund }
    public enum InvoiceReason
    {
        RentalPayment,
        DepositTaken,
        LateHours,
        FuelShortage,
        Fine,
        AccidentFee,
        DepositReturn
    }
    public class Invoice
    {
        public int Id { get; set; }
        public decimal Amount {  get; set; }
        public int ClientId {  get; set; }
        public int ContractId {  get; set; }
        public DateTime Date { get; set; }
        public InvoiceType Type { get; set; }
        public InvoiceReason Reason { get; set; }
        public int? LateHoursNumber {  get; set; }
        public bool IsDeleted { get; set; } = false;
    }
}
