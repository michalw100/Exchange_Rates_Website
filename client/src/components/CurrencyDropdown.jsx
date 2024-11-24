import React, { useEffect, useState } from "react";
import axios from "axios";
import { Select, Option } from "@material-tailwind/react";
import Loading from "./Loading";

const CurrencyDropdown = ({ baseCurrency, setBaseCurrency }) => {
  const [currencies, setCurrencies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const response = await axios.get(
          "http://localhost:7082/api/ExchangeRates/currencies"
        );
        setCurrencies(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching currencies:", err);
        setError("Failed to fetch currencies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCurrencies();
  }, []);

  if (loading) {
    return <Loading/>;
  }

  if (error) {
    return (
      <div className="text-red-500 p-4 rounded-lg bg-red-50">
        {error}
      </div>
    );
  }

  return (
    <div className="w-72">
      <Select
        value={baseCurrency}
        onChange={(newValue) => setBaseCurrency(newValue)}
        label="Select Currency"
        color="blue"
      >
        {currencies.map((currency) => (
          <Option key={currency} value={currency}>
            {currency}
          </Option>
        ))}
      </Select>
    </div>
  );
};

export default CurrencyDropdown;