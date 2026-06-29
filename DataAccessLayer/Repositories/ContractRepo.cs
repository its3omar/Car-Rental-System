
namespace MyApp.DataAccessLayer.Repositories
{
    public class ContractRepo : BaseRepository<Contract>
    {
        public ContractRepo(AppDbContext context) : base(context)
        {
        }
    }
}