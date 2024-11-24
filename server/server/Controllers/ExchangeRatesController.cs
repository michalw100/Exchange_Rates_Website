using Microsoft.AspNetCore.Mvc;
using server.Services;

namespace server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ExchangeRatesController : ControllerBase
    {
        private readonly IExchangeRatesService _currencyService;

        public ExchangeRatesController(IExchangeRatesService currencyService)
        {
            _currencyService = currencyService;
        }

        [HttpGet("currencies")]
        public IActionResult GetNames()
        {
            var currencyNames = _currencyService.GetSupportedCurrencies();
            if (currencyNames == null || !currencyNames.Any())
            {
                return NotFound("No currencies found.");
            }

            return Ok(currencyNames);
        }


        [HttpGet("currency/{currency}")]
        public IActionResult GetRateByCurrency(string currency)
        {
            var rates = _currencyService.GetExchangeRates(currency);
            if (rates == null)
            {
                return NotFound("Currency not supported.");
            }

            return Ok(rates);
        }
    }
}

