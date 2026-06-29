

using System.ComponentModel.DataAnnotations;

namespace MyApp.DataAccessLayer.Repositories
{
    public class AccountRepo : BaseRepository<Account>
    {
        public AccountRepo(AppDbContext context) : base(context)
        {
        }

        public bool UpdatePassword(Account account)
        {
            _context.Accounts.Attach(account);
            _context.Entry(account).Property(a => a.PasswordHash).IsModified = true;
            return _context.SaveChanges() > 0;
        }
        public Account? GetAccountByEmail(string email)
        {
            return _context.Accounts.FirstOrDefault(a => a.Email == email);
            
        }
        public bool IsNewEmail(string email) { 
        return ! _context.Accounts.Any(a=>a.Email.ToLower()==email.ToLower());
        }
    }
}