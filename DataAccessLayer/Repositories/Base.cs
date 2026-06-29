

namespace MyApp.DataAccessLayer.Repositories
{
    public class BaseRepository<T> where T : class
    {
        protected readonly AppDbContext _context;
        protected readonly DbSet<T> _dbSet;

        public BaseRepository(AppDbContext context)
        {
            _context = context;
            _dbSet = _context.Set<T>();
        }

        public T GetById(int id)
        {
            return _dbSet.Find(id);
        }

        public IEnumerable<T> GetAll()
        {
            return _dbSet.ToList();
        }

        public bool Add(T entity)
        {
            _dbSet.Add(entity);
            return _context.SaveChanges()>0;
        }

        public bool Update(T entity)
        {
            _dbSet.Update(entity);
            return _context.SaveChanges()>0;
        }

        public bool Delete(T entity)
        {
            _dbSet.Remove(entity);
            return _context.SaveChanges()>0;
        }
    }
}