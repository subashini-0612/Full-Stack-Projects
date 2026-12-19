using Microsoft.EntityFrameworkCore;
using SkillSwap_backend.Data;
using SkillSwap_backend.Interfaces;
using SkillSwap_backend.Models;

namespace SkillSwap_backend.Services
{
    public class UserService : IUserService
    {
        private readonly SkillBridgeDbContext _context;

        public UserService(SkillBridgeDbContext context)
        {
            _context = context;
        }

        public async Task<List<User>> GetAllUsers()
        {
            return await _context.Users.ToListAsync();
        }

        public async Task<User?> GetUserById(int id)
        {
            return await _context.Users
               .FirstOrDefaultAsync(x => x.UserId == id); ;
        }

        public async Task<User?> UpdateUser(User user)
        {
            var existingUser = await _context.Users
                .FirstOrDefaultAsync(x => x.UserId == user.UserId);

            if (existingUser == null)
            {
                return null;
            }

            existingUser.FullName = user.FullName;
            existingUser.Email = user.Email;
            existingUser.College = user.College;
            existingUser.Department = user.Department;
            existingUser.Location = user.Location;
            existingUser.Phone = user.Phone;
            existingUser.Bio = user.Bio;
            existingUser.SkillsOffered = user.SkillsOffered;
            existingUser.SkillsWanted = user.SkillsWanted;
            existingUser.Experience = user.Experience;
            existingUser.TeachingLevel = user.TeachingLevel;

            await _context.SaveChangesAsync();

            return existingUser;
        }
    }
}
