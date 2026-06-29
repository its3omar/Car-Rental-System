
namespace MyApp.DataAccessLayer.Repositories
{
    public class InvoiceRepo : BaseRepository<Invoice>
    {
        public InvoiceRepo(AppDbContext context) : base(context)
        {
        }
        public bool UpdateReason(Invoice invoice)
        {
            _context.Attach(invoice);
            _context.Entry(invoice).Property(i => i.Reason).IsModified = true;
            return _context.SaveChanges() > 0;
        }
    }
}