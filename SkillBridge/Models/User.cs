using System.ComponentModel.DataAnnotations;

namespace SkillSwap_backend.Models
{
    public class User
    {
        [Key]
        public int UserId { get; set; }

        [Required]
        public string FullName { get; set; }

        [Required]
        public string Email { get; set; }

        [Required]
        public string Password { get; set; }

        public string College { get; set; }

        public string Department { get; set; }

        public string Location { get; set; }

        public string Phone { get; set; }

        public string? Bio { get; set; }

        public string SkillsOffered { get; set; }

        public string SkillsWanted { get; set; }
        public string? Experience { get; set; }

        public string? TeachingLevel { get; set; }
    }
}
