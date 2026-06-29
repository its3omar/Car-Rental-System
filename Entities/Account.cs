
namespace MyApp.Entities

{
    public enum AccountRole
    {
        Client = 0,
        Employee = 1
    }
    public class Account
    {
        public int Id { set; get; }
        public string Email { set; get; }
        public string PasswordHash {  set; get; }
        public  AccountRole Role { set; get; }
    }
}
