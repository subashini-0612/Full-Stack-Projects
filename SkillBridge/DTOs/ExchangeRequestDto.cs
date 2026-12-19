namespace SkillSwap_backend.DTOs
{
    public class ExchangeRequestDto
    {
        public int SenderId { get; set; }

        public int ReceiverId { get; set; }

        public string OfferedSkill { get; set; }

        public string WantedSkill { get; set; }
    }
}
