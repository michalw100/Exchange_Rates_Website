import { useState } from "react";
import CurrencyDropdown from "./components/CurrencyDropdown";
import ExchangeRatesTable from "./components/ExchangeRatesTable";
import { CardHeader, CardBody } from "@material-tailwind/react";

const App = () => {
  const [baseCurrency, setBaseCurrency] = useState("USD");

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-8">
          <CardHeader 
            floated={false} 
            shadow={false} 
            className="bg-transparent"
          >
            <div className="flex items-center p-4">
              <h2 className="text-2xl font-bold text-gray-900">
                Exchange Rates
              </h2>
            </div>
          </CardHeader>
          <CardBody>
            <div className="mb-6">
              <CurrencyDropdown setBaseCurrency={setBaseCurrency} baseCurrency={baseCurrency} />
            </div>
            <ExchangeRatesTable baseCurrency={baseCurrency} />
          </CardBody>
      </div>
    </div>
  );
};

export default App;