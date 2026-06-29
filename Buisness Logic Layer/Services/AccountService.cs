using System.Text.RegularExpressions;

namespace MyApp.BuisnessLogicLayer.Services
{
    public class AccountService
    {
        AccountRepo _accountRepo;
        public AccountService(AccountRepo accountRepo)
        {

            _accountRepo = accountRepo;
        }
        public ResultOf<int> Login(string email, string password)
        {
            Account ?account = _accountRepo.GetAccountByEmail(email);
            if (account == null)
            {
                return ResultOf<int>.Fail("Account not found");
            }

            if (!BCrypt.Net.BCrypt.Verify(password, account.PasswordHash))
            {
                return ResultOf<int>.Fail("Invalid email or password");

            }
            return ResultOf<int>.Ok(account.Id);
        }
        private Result IsNewEmail(string email)
        {
            if (_accountRepo.IsNewEmail(email))
                return Result.Ok();
            return Result.Fail("The email is already exist");
        }
        private Result IsMatchedStrings(string str1, string str2)
        {
            if (str1 != str2)
            {
                return Result.Fail("The passwords are not matched");
            }
            return Result.Ok();
        }
        private Result CheckAccountRequirements(string email,string password,string passwordConfirm)
        {
            Result r;
            r=IsMatchedStrings(password,passwordConfirm);
            if (!r.Success)
            {
                return Result.Fail(r.Message);
            }
            r = IsNewEmail(email);
            if (!r.Success)
                return Result.Fail(r.Message);

            r = IsValidPassword(password);
            if (!r.Success)
                return Result.Fail(r.Message);

            r = IsValidEmail(email);
            if (!r.Success)
                return Result.Fail(r.Message);

            
            return Result.Ok();
        }
        public ResultOf<int> CreateAccount(string email, string password,string passwordConfirm)
        {
            Result r = CheckAccountRequirements(email, password,passwordConfirm);
            if (!r.Success)
                return ResultOf<int>.Fail(r.Message);

            Account account = new Account();
            account.Email = email;
            account.PasswordHash=GetPasswordHash(password);
            account.Role = AccountRole.Client;
            if (_accountRepo.Add(account))
                return ResultOf<int>.Ok(account.Id);
            return ResultOf<int>.Fail("Unknown error occured");


        }
        private Result IsValidEmail(string email)
        {
            if (string.IsNullOrWhiteSpace(email))
                return Result.Fail("The email is Empty!");

            // نمط بسيط للتحقق من البريد الإلكتروني
            string pattern = @"^[^@\s]+@[^@\s]+\.[^@\s]+$";

            if (Regex.IsMatch(email, pattern))
                return Result.Ok();
            else
                return Result.Fail("The email pattern is wrong");
        
    

}
        private Result IsValidPassword(string password)
        {
            if (String.IsNullOrWhiteSpace(password))
            {
                return Result.Fail("Password field is empty!");
            }
            if (password.Length < 8)
            {
                return Result.Fail("Password must be 8 or more digits");
            }
            if (!(password.Any(char.IsLetter) && password.Any(char.IsDigit)))
            {
            return Result.Fail("Password must contains Letters and digits");
            }
            return Result.Ok();

        }
        private String GetPasswordHash(string password)
        {
            return (BCrypt.Net.BCrypt.HashPassword(password));
            
        }


   
        public Result UpatePassword(int id, string oldPassword, string newPassword)
        {
            Result r = IsValidPassword(newPassword);
            if (!r.Success) {
                return Result.Fail(r.Message);
            }
            Account? account = _accountRepo.GetById(id);
            if (account == null)
            {
                return Result.Fail("User not found");
            }

            if (!BCrypt.Net.BCrypt.Verify (oldPassword, account.PasswordHash))
            {
                return Result.Fail("Old password is incorrect");
            }
            account.PasswordHash = GetPasswordHash(newPassword);
            if (_accountRepo.UpdatePassword(account))
                return Result.Ok();
            else
                return Result.Fail("Unknown error occured");
        }

        public Result DeleteAccount(int id)
        {

            Account? account = _accountRepo.GetById(id);

            if (account == null)
            {
                return Result.Fail("Account not found");
            }


            if (_accountRepo.Delete(account))
                return Result.Ok("Account Deleted Successfully !");
            else
                return Result.Fail("Unknown error occured");

        }
        public ResultOf<Account> GetAccountById(int id)
        {
            Account? account = _accountRepo.GetById(id);
            if (account == null)
            {
                return ResultOf<Account>.Fail("Account not found");
            }
            else return ResultOf<Account>.Ok(account);
        }
       public List<Account> GetAllAccounts()
        {
            return _accountRepo.GetAll().ToList();
        }
    }
}


