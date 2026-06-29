using Microsoft.AspNetCore.Mvc;
using MyApp.BuisnessLogicLayer.Services;
using MyApp.Entities; // InvoiceType, InvoiceReason

namespace MyApp.API.Controllers
{
    [ApiController]
    [Route("api/invoices")]
    public class InvoiceController : ControllerBase
    {
        private readonly InvoiceService _invoiceService;

        public InvoiceController(InvoiceService invoiceService)
        {
            _invoiceService = invoiceService;
        }

        // GET api/invoices
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var invoices = await Task.Run(() => _invoiceService.GetAllInvoices());
            return Ok(invoices);
        }

        // GET api/invoices/{id}
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await Task.Run(() => _invoiceService.GetInvoiceById(id));
            if (!result.Success)
                return NotFound(new { message = result.Message });
            return Ok(new { id = result.Data });
        }

        // POST api/invoices
        // Manually creates an invoice (e.g. for late fees or ad-hoc charges).
        // For standard rental flow, invoices are generated automatically via ContractService.
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateInvoiceRequest request)
        {
            var result = await Task.Run(() =>
                _invoiceService.CreateInvoice(
                    request.Amount, request.ClientId, request.ContractId,
                    request.Type, request.Reason));

            if (!result.Success)
                return BadRequest(new { message = result.Message });

            return CreatedAtAction(nameof(GetById),
                new { id = result.Data.Id },
                result.Data);
        }

        // PATCH api/invoices/{id}/reason
        // Corrects the reason on an existing invoice, subject to BLL rules:
        //   • refund invoices may only carry DepositReturn reason.
        //   • payment invoices may not carry DepositReturn reason.
        [HttpPatch("{id:int}/reason")]
        public async Task<IActionResult> UpdateReason(int id, [FromBody] UpdateInvoiceReasonRequest request)
        {
            var result = await Task.Run(() => _invoiceService.ChangeInvoiceReason(id, request.Reason));

            if (!result.Success)
            {
                if (result.Message.Contains("not found", StringComparison.OrdinalIgnoreCase))
                    return NotFound(new { message = result.Message });
                return BadRequest(new { message = result.Message });
            }

            return NoContent();
        }
    }

    // ── Request DTOs ──────────────────────────────────────────────────────────
    public record CreateInvoiceRequest(
        decimal Amount,
        int ClientId,
        int ContractId,
        InvoiceType Type,
        InvoiceReason Reason);

    public record UpdateInvoiceReasonRequest(InvoiceReason Reason);
}
