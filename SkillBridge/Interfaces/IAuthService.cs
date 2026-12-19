using SkillSwap_backend.DTOs;
using SkillSwap_backend.Models;

namespace SkillSwap_backend.Interfaces
{
    public interface IAuthService
    {
        Task<User> Register(RegisterDto dto);

        Task<User?> Login(LoginDto dto);
    }
}
