using SkillSwap_backend.Models;

namespace SkillSwap_backend.Interfaces
{
    public interface IChatService
    {
        Task<ChatMessage> SendMessage(ChatMessage message);

        Task<List<ChatMessage>> GetMessages(int requestId);

        Task<bool> DeleteMessage(int messageId, int userId);

        Task<int> GetUnreadCount(int userId);

        Task MarkMessagesAsRead(int requestId, int userId);
    }
}
