
using MyApp.DataAccessLayer.Repositories;
using MyApp.Entities;
using System.Net;

namespace MyApp.BuisnessLogicLayer.Services
{

    public class ClientService
    {
        ClientRepo _clientRepo;
        
        public ClientService(ClientRepo clientRepo)
        {
            _clientRepo = clientRepo;
   
        }
        public List<Client> GetAllClients()
        {
            return _clientRepo.GetAll().ToList();
        }


        public ResultOf<Client> GetClientById(int id)
        {
            Client? client = _clientRepo.GetById(id);
            if (client == null)
            {
                return ResultOf<Client>.Fail("Client not found");
            }
            if (client.isDeleted)
            {
                return ResultOf<Client>.Fail("Client has been deleted");
            }
            return ResultOf<Client>.Ok(client);
        }


        private Result IsValidAddress(string address)
        {
            if (string.IsNullOrWhiteSpace(address))
                return Result.Fail("Address must not be empty.");

            if (address.Length < 5 || address.Length > 200)
                return Result.Fail("Address must be between 5 and 200 characters.");

            return Result.Ok();
        }


        private Result IsValidDriverLicenseNumber(string licenseNumber)
        {
            if (string.IsNullOrWhiteSpace(licenseNumber))
                return Result.Fail("Driver license number must not be empty.");

            if (licenseNumber.Length < 5 || licenseNumber.Length > 15)
                return Result.Fail("Driver license number must be between 5 and 15 characters.");

            return Result.Ok();
        }

        private Result IsValidName(string name)
        {
            if (string.IsNullOrWhiteSpace(name))
            {
                return Result.Fail("The name mustn't be exist!");
            }
            if (name.Length <= 2)
            {
                return Result.Fail("Invalid name");
            }
            return Result.Ok();
        }

        private Result IsValidLicenseDate(DateOnly licenseDate)
        {
            if (licenseDate > DateOnly.FromDateTime(DateTime.Now))
                return Result.Ok();
            return Result.Fail("Invalid Date");
        }

        private Result CheckClientProfileRequirements(string name, string address, string driverLicenseNumber)
        {
            Result result;
            result = IsValidName(name);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            result = IsValidAddress(address);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            result = IsValidDriverLicenseNumber(driverLicenseNumber);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            return Result.Ok();
        }
        private Client CreateOneObject(string name, int accountId, string address, string driverLicenseNumber, DateOnly licenseExpiry)

        {
            Client client = new Client();
            client.Name = name;
            client.AccountId = accountId;
            client.Address = address;
            client.DriverLicenseNumber = driverLicenseNumber;
            client.LicenseExpiryDate = licenseExpiry;
            return client;
        }

        public ResultOf<int> CreateClient(string name, int accountId, string address, string driverLicenseNumber, DateOnly licenseExpiry)
        {
            Result result = CheckClientProfileRequirements(name, address, driverLicenseNumber);
            if (!result.Success)
            {
                return ResultOf<int>.Fail(result.Message);
            }
            Client client = CreateOneObject(name, accountId, address, driverLicenseNumber, licenseExpiry);

            if (_clientRepo.Add(client))
                return ResultOf<int>.Ok(client.Id);
            else
                return ResultOf<int>.Fail("Unknown error occured");
        }


        public Result UpdateClientName(int id, string newName)
        {
            Result result = IsValidName(newName);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            Client c = GetClientById(id).Data;
            if (c == null)
            {
                return Result.Fail("Client is not exist");
            }
            c.Name = newName;
            if (_clientRepo.UpdateName(c))
                return Result.Ok();
            return Result.Fail("Unknown error occured");

        }

        public Result UpdateClientAddress(int id, string newAddress) {
            Result result = IsValidAddress(newAddress);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            Client c = GetClientById(id).Data;
            if (c == null)
            {
                return Result.Fail("Client is not exist");
            }
            c.Address = newAddress;
            if (_clientRepo.UpdateName(c))
                return Result.Ok();
            return Result.Fail("Unknown error occured");

        }
        public Result UpdateClientLicenseNumber(int id, string newNumber)
        {
            Result result = IsValidDriverLicenseNumber(newNumber);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            Client c = GetClientById(id).Data;
            if (c == null)
            {
                return Result.Fail("Client is not exist");
            }
            c.DriverLicenseNumber = newNumber;
            if (_clientRepo.UpdateName(c))
                return Result.Ok();
            return Result.Fail("Unknown error occured");

        }
        public Result UpdateClientLicenseExpireDate(int id, DateOnly newDate)
        {

            Result result = IsValidLicenseDate(newDate);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            Client c = GetClientById(id).Data;
            if (c == null)
            {
                return Result.Fail("Client is not exist");
            }
            c.LicenseExpiryDate = newDate;
            if (_clientRepo.UpdateName(c))
                return Result.Ok();
            return Result.Fail("Unknown error occured");

        }
        public Result DeleteClient(int id)
        {
            Client client = GetClientById(id).Data;
            if (client == null)
            {
                return Result.Fail("Client not found");
            }
            if (_clientRepo.Delete(client))
                return Result.Ok("Account Deleted Successfully !");
            else
                return Result.Fail("Unknown error occured");

        }
        //public ResultOf<Client> GetClientByAccountId(int id){}
        public ResultOf<Client> GetClientByAccountId(int accountId)
        {
            Client? client = _clientRepo.GetById(accountId);
            if (client == null)
            {
                return ResultOf<Client>.Fail("No client with this account");
            }
            return ResultOf<Client>.Ok(client);
        }


        private Result isLicenseExpired(DateOnly expireDate)
        {
            if (DateOnly.FromDateTime(DateTime.Now) > expireDate)
            {
                return Result.Fail("Your driving license is expired !");
            } return Result.Ok();
        }
        
        public Result canClientRentCar(int id)
        {
            ResultOf<Client> result = GetClientById(id);
            if (!result.Success)
            {
                return Result.Fail(result.Message);
            }
            result.Success = isLicenseExpired(result.Data.LicenseExpiryDate).Success;
            if (!result.Success)
            {
                return Result.Fail("Your License is Expired");
            }
            return Result.Ok();
        }
    } 

}
