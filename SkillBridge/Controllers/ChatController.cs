using Microsoft.AspNetCore.Mvc;
using SkillSwap_backend.Interfaces;
using SkillSwap_backend.Models;

namespace SkillSwap_backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChatController : ControllerBase
    {
        private readonly IChatService _chatService;

        public ChatController(IChatService chatService)
        {
            _chatService = chatService;
        }

        // Send a message
        [HttpPost("SendMessage")]
        public async Task<IActionResult> SendMessage(ChatMessage message)
        {
            var result = await _chatService.SendMessage(message);

            return Ok(result);
        }

        // Get messages for an exchange
        [HttpGet("GetMessages/{requestId}")]
        public async Task<IActionResult> GetMessages(int requestId)
        {
            var messages = await _chatService.GetMessages(requestId);

            return Ok(messages);
        }

        [HttpDelete("DeleteMessage/{id}")]
        public async Task<IActionResult> DeleteMessage(int id)
        {
            var userId = int.Parse(Request.Headers["UserId"]);

            var result = await _chatService.DeleteMessage(id, userId);

            if (!result)
            {
                return NotFound();
            }

            return Ok(new
            {
                message = "Message deleted successfully."
            });
        }

        [HttpGet("GetUnreadCount/{userId}")]
        public async Task<IActionResult> GetUnreadCount(int userId)
        {
            var count = await _chatService.GetUnreadCount(userId);

            return Ok(count);
        }

        [HttpPut("MarkMessagesAsRead/{requestId}/{userId}")]
        public async Task<IActionResult> MarkMessagesAsRead(
             int requestId,
             int userId)
        {
            await _chatService.MarkMessagesAsRead(requestId, userId);

            return Ok();
        }
    }
}
