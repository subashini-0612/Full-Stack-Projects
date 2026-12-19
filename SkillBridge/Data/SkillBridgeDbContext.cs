using Microsoft.EntityFrameworkCore;
using SkillSwap_backend.Models;

namespace SkillSwap_backend.Data
{
    public class SkillBridgeDbContext : DbContext
    {
        public SkillBridgeDbContext(DbContextOptions<SkillBridgeDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }

        public DbSet<ExchangeRequest> ExchangeRequests { get; set; }

        public DbSet<ChatMessage> ChatMessages { get; set; }
    }
}
