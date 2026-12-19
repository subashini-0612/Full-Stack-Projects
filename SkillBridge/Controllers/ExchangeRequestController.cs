using Microsoft.AspNetCore.Mvc;
using SkillSwap_backend.DTOs;
using SkillSwap_backend.Interfaces;

namespace SkillSwap_backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ExchangeRequestController : ControllerBase
    {
        private readonly IExchangeRequestService _exchangeRequestService;

        public ExchangeRequestController(IExchangeRequestService exchangeRequestService)
        {
            _exchangeRequestService = exchangeRequestService;
        }

        [HttpPost("SendRequest")]
        public async Task<IActionResult> SendRequest(ExchangeRequestDto dto)
        {
            var request = await _exchangeRequestService.SendRequest(dto);
            return Ok(request);
        }

        [HttpGet("GetAllRequests")]
        public async Task<IActionResult> GetAllRequests()
        {
            var requests = await _exchangeRequestService.GetAllRequests();
            return Ok(requests);
        }

        [HttpPut("AcceptRequest/{id}")]
        public async Task<IActionResult> AcceptRequest(int id)
        {
            var request = await _exchangeRequestService.AcceptRequest(id);

            if (request == null)
                return NotFound();

            return Ok(request);
        }

        [HttpPut("RejectRequest/{id}")]
        public async Task<IActionResult> RejectRequest(int id)
        {
            var request = await _exchangeRequestService.RejectRequest(id);

            if (request == null)
                return NotFound();

            return Ok(request);
        }

        [HttpPut("CompleteExchange/{id}")]
        public async Task<IActionResult> CompleteExchange(int id)
        {
            var request = await _exchangeRequestService.CompleteExchange(id);

            if (request == null)
                return NotFound();

            return Ok(request);
        }
    }
}
