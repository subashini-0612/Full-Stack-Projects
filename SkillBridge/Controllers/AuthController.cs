using Microsoft.AspNetCore.Mvc;
using SkillSwap_backend.DTOs;
using SkillSwap_backend.Interfaces;

namespace SkillSwap_backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("Register")]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            var result = await _authService.Register(dto);

            return Ok(result);
        }

        [HttpPost("Login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            var user = await _authService.Login(dto);

            if (user == null)
            {
                return BadRequest("Invalid Email or Password");
            }

            return Ok(user);
        }
    }
}