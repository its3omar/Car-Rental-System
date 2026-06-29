
namespace MyApp.BuisnessLogicLayer.Services
{
    public class InvoiceService
    {
        InvoiceRepo _invoiceRepo;
        public InvoiceService(InvoiceRepo invoiceRepo)
        {
            _invoiceRepo = invoiceRepo;
        }
        public List<Invoice> GetAllInvoices()
        {
            return _invoiceRepo.GetAll().ToList();
        }
        public ResultOf<int> GetInvoiceById(int id)
        {
            Invoice? invoice = _invoiceRepo.GetById(id);
            if (invoice == null)
            {
                return ResultOf<int>.Fail("Invoice not found");
            }
            if (invoice.IsDeleted)
            {
                return ResultOf<int>.Fail("Invoice not found, maybe it has been deleted");
            }
            return ResultOf<int>.Ok(invoice.Id);
        }
        public Result ChangeInvoiceReason(int id,InvoiceReason reason)
        {
            Invoice? invoice= _invoiceRepo.GetById(id);
            if (invoice == null)
            {
                return Result.Fail("invoice not found");
            }
            if (invoice.Type==InvoiceType.refund && invoice.Reason == InvoiceReason.DepositReturn)
            {
                if (_invoiceRepo.UpdateReason(invoice))
                    return Result.Ok();
                else
                    return Result.Fail("Sorry, Unknown error occured");
            }
            if (invoice.Type == InvoiceType.payment && invoice.Reason != InvoiceReason.DepositReturn)
            {
                if (_invoiceRepo.UpdateReason(invoice))
                    return Result.Ok();
                else
                    return Result.Fail("Sorry, Unknown error occured");
            }
            return Result.Fail("The type and reasonn are not qualified");
        }
        private Result IsValidAmount(decimal amount)
        {
            if (amount < 0)
            {
                return Result.Fail("The amount must be greater than zero");
            }
            return Result.Ok();
        }
        private Invoice CreateOneObject(decimal amount, int clientId, int contractId, InvoiceType type, InvoiceReason reason)
        {
            Invoice invoice = new Invoice();
            invoice.Amount = amount;
            invoice.ClientId = clientId;
            invoice.ContractId = contractId;
            invoice.Date = DateTime.Now;
            invoice.Reason = reason;
            return invoice;
        }
        public ResultOf<Invoice> CreateInvoice (decimal amount,int clientId,int contractId,InvoiceType type,InvoiceReason reason)
        {
            Result result = IsValidAmount(amount);
            if (!result.Success)
            {
                return ResultOf<Invoice>.Fail(result.Message);
            }
            Invoice invoice = CreateOneObject (amount, clientId, contractId, type, reason);
            if (!_invoiceRepo.Add(invoice)) {
                return ResultOf<Invoice>.Fail("can not create invoice currently");
            }
            return ResultOf<Invoice>.Ok(invoice);
        }

    }
}
