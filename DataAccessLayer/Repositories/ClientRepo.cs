

namespace MyApp.DataAccessLayer.Repositories
{
    public class ClientRepo : BaseRepository<Client>
    {
        public ClientRepo(AppDbContext context) : base(context)
        {
        }
        public bool UpdateName (Client client)
        {
            _context.Attach(client);
            _context.Entry(client).Property(c => c.Name).IsModified = true;
            return _context.SaveChanges()>0;
        }
    }
}