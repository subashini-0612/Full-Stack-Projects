using SkillSwap_backend.DTOs;
using SkillSwap_backend.Models;

namespace SkillSwap_backend.Interfaces
{
    public interface IExchangeRequestService
    {
        Task<ExchangeRequest> SendRequest(ExchangeRequestDto dto);

        Task<List<ExchangeRequest>> GetAllRequests();

        Task<ExchangeRequest?> AcceptRequest(int requestId);

        Task<ExchangeRequest?> RejectRequest(int requestId);

        Task<ExchangeRequest?> CompleteExchange(int requestId);

    }
}
