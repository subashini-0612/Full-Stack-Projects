using Microsoft.EntityFrameworkCore;
using SkillSwap_backend.Data;
using SkillSwap_backend.DTOs;
using SkillSwap_backend.Interfaces;
using SkillSwap_backend.Models;

namespace SkillSwap_backend.Services
{
    public class ExchangeRequestService : IExchangeRequestService
    {
        private readonly SkillBridgeDbContext _context;

        public ExchangeRequestService(SkillBridgeDbContext context)
        {
            _context = context;
        }

        public async Task<ExchangeRequest> SendRequest(ExchangeRequestDto dto)
        {
            var request = new ExchangeRequest
            {
                SenderId = dto.SenderId,
                ReceiverId = dto.ReceiverId,
                OfferedSkill = dto.OfferedSkill,
                WantedSkill = dto.WantedSkill,
                RequestedDate = DateTime.Now,
                Status = "Pending"
            };

            _context.ExchangeRequests.Add(request);
            await _context.SaveChangesAsync();

            return request;
        }

        public async Task<List<ExchangeRequest>> GetAllRequests()
        {
            return await _context.ExchangeRequests.ToListAsync();
        }

        public async Task<ExchangeRequest?> AcceptRequest(int requestId)
        {
            var request = await _context.ExchangeRequests
                .FirstOrDefaultAsync(x => x.RequestId == requestId);

            if (request == null)
            {
                return null;
            }

            request.Status = "Accepted";

            await _context.SaveChangesAsync();

            return request;
        }

        public async Task<ExchangeRequest?> RejectRequest(int requestId)
        {
            var request = await _context.ExchangeRequests
                .FirstOrDefaultAsync(x => x.RequestId == requestId);

            if (request == null)
            {
                return null;
            }

            request.Status = "Rejected";

            await _context.SaveChangesAsync();

            return request;
        }

        public async Task<ExchangeRequest?> CompleteExchange(int requestId)
        {
            var request = await _context.ExchangeRequests
                .FirstOrDefaultAsync(x => x.RequestId == requestId);

            if (request == null)
            {
                return null;
            }

            request.Status = "Completed";

            await _context.SaveChangesAsync();

            return request;
        }
    }
}
