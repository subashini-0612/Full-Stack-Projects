using Microsoft.EntityFrameworkCore;
using SkillSwap_backend.Data;
using SkillSwap_backend.Interfaces;
using SkillSwap_backend.Models;

namespace SkillSwap_backend.Services
{
    public class ChatService : IChatService
    {
        private readonly SkillBridgeDbContext _context;

        public ChatService(SkillBridgeDbContext context)
        {
            _context = context;
        }

        public async Task<ChatMessage> SendMessage(ChatMessage message)
        {
            message.SentAt = DateTime.Now;

            _context.ChatMessages.Add(message);

            await _context.SaveChangesAsync();

            return message;
        }

        public async Task<List<ChatMessage>> GetMessages(int requestId)
        {
            return await _context.ChatMessages
                .Where(message => message.RequestId == requestId)
                .OrderBy(message => message.SentAt)
                .ToListAsync();
        }

        public async Task<bool> DeleteMessage(int messageId, int userId)
        {
            var message = await _context.ChatMessages
                .FirstOrDefaultAsync(m =>
                    m.ChatMessageId == messageId &&
                    m.SenderId == userId);

            if (message == null)
            {
                return false;
            }

            _context.ChatMessages.Remove(message);

            await _context.SaveChangesAsync();

            return true;
        }
        public async Task<int> GetUnreadCount(int userId)
        {
            return await _context.ChatMessages
                .CountAsync(message =>
                    message.ReceiverId == userId &&
                    !message.IsRead);
        }

        public async Task MarkMessagesAsRead(int requestId, int userId)
        {
            var messages = await _context.ChatMessages
                .Where(message =>
                    message.RequestId == requestId &&
                    message.ReceiverId == userId &&
                    !message.IsRead)
                .ToListAsync();

            foreach (var message in messages)
            {
                message.IsRead = true;
            }

            await _context.SaveChangesAsync();
        }
    }
}
