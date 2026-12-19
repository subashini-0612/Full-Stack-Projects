namespace SkillSwap_backend.Models
{
    public class ChatMessage
    {
        public int ChatMessageId { get; set; }

        public int RequestId { get; set; }

        public int SenderId { get; set; }

        public int ReceiverId { get; set; }

        public string Message { get; set; }

        public DateTime SentAt { get; set; }
        public bool IsRead { get; set; }
    }
}
