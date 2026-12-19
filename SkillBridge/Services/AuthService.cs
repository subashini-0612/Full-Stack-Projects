using Microsoft.AspNetCore.Authentication;
using Microsoft.EntityFrameworkCore;
using SkillSwap_backend.Data;
using SkillSwap_backend.DTOs;
using SkillSwap_backend.Interfaces;
using SkillSwap_backend.Models;

namespace SkillSwap_backend.Services
{
    public class AuthService : IAuthService

    {
        private readonly SkillBridgeDbContext _context;

        public AuthService(SkillBridgeDbContext context)
        {
            _context = context;
        }

        public async Task<User> Register(RegisterDto dto)
        {
            User user = new User()
            {
                FullName = dto.FullName,
                Email = dto.Email,
                Password = dto.Password,
                College = dto.College,
                Department = dto.Department,
                Location = dto.Location,
                Phone = dto.Phone,
                Bio = dto.Bio,
                SkillsOffered = dto.SkillsOffered,
                SkillsWanted = dto.SkillsWanted
            };

            await _context.Users.AddAsync(user);
            await _context.SaveChangesAsync();

            return user;
        }

        public async Task<User?> Login(LoginDto dto)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(x =>
                    x.Email == dto.Email &&
                    x.Password == dto.Password);

            return user;
        }
    }
}
