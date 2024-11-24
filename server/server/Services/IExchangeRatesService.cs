namespace server.Services
{
    public interface IExchangeRatesService
    {
        IEnumerable<string> GetSupportedCurrencies();
        Dictionary<string, decimal>? GetExchangeRates(string currency);

    }
}
