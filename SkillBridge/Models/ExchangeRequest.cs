using System.ComponentModel.DataAnnotations;

namespace SkillSwap_backend.Models
{
    public class ExchangeRequest
    {
        [Key]
        public int RequestId { get; set; }

        public int SenderId { get; set; }

        public int ReceiverId { get; set; }

        public string OfferedSkill { get; set; }

        public string WantedSkill { get; set; }

        public DateTime RequestedDate { get; set; }

        public string Status { get; set; }
    }
}
