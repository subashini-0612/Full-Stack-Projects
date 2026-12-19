using SkillSwap_backend.Models;

namespace SkillSwap_backend.Interfaces
{
    public interface IUserService
    {
        Task<List<User>> GetAllUsers();

        Task<User?> GetUserById(int id);

        Task<User?> UpdateUser(User user);
    }
}
