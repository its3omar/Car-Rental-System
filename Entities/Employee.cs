
namespace MyApp.Entities
{
    public class Employee
    {
        public int Id { get; set; }
        public string Name {  get; set; }
        public int AccountId {  get; set; }
        public bool isDeleted {  get; set; } = false;
        public ICollection<Contract> Conracts { get; set; } = new List<Contract>();
        
    }
}
