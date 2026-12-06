import React, { useEffect, useMemo, useState } from "react";
import { useReactTable, createColumnHelper, getCoreRowModel, getSortedRowModel} from "@tanstack/react-table";
import axios from "axios";
import { Card, Typography } from "@material-tailwind/react";
import { BiSortUp, BiSortDown } from "react-icons/bi";
import Loading from "./Loading";

const ExchangeRatesTable = ({ baseCurrency }) => {
  const [currenciesData, setCurrenciesData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `http://localhost:7082/api/ExchangeRates/currency/${baseCurrency}`
        );
        const data = Object.entries(response.data).map(([currency, value]) => ({
          baseCurrency,
          currency,
          value,
        }));
        setCurrenciesData(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching exchange rates:", err);
        setError("Failed to fetch exchange rates. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [baseCurrency]);

  const columnHelper = createColumnHelper();

  const columns = useMemo(
    () => [
      columnHelper.accessor("baseCurrency", {
        header: "Base Currency",
        enableSorting: false,
        cell: () => baseCurrency,
      }),
      columnHelper.accessor("currency", {
        header: "Currency",
        enableSorting: true,
      }),
      columnHelper.accessor("value", {
        header: "Exchange Rate",
        enableSorting: true,
        cell: (info) => info.getValue().toFixed(4),
      }),
    ],
    [baseCurrency]
  );

  const filteredCurrenciesData = useMemo(() => {
    const normalizedSearchText = searchText.trim().toLowerCase();

    if (!normalizedSearchText) {
      return currenciesData;
    }

    return currenciesData.filter(({ currency }) =>
      currency.toLowerCase().includes(normalizedSearchText)
    );
  }, [currenciesData, searchText]);

  const table = useReactTable({
    data: filteredCurrenciesData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="text-red-500 p-4 rounded-lg bg-red-50">
        {error}
      </div>
    );
  }

  return (
    <Card className="overflow-hidden">
      <div className="p-4">
        <input
          type="text"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="Search currency..."
          className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>
      {table.getRowModel().rows.length === 0 ? (
        <Typography
          variant="small"
          color="blue-gray"
          className="p-4 text-center font-normal"
        >
          No currencies found
        </Typography>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-max table-auto text-left">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="cursor-pointer border-b border-gray-200 bg-gray-50 p-4"
                  >
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="flex items-center justify-between gap-2 font-bold leading-none"
                    >
                      {header.column.columnDef.header}
                      {header.column.getCanSort() && (
                        <span className="text-gray-500">
                          {header.column.getIsSorted() === "asc" ? (
                            <BiSortUp size="1.25rem" />
                          ) : (
                            <BiSortDown size="1.25rem" />
                          )}
                        </span>
                      )}
                    </Typography>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row, index) => (
              <tr
                key={row.id}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="p-4 border-b border-gray-200"
                  >
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-normal"
                    >
                      {cell.renderValue()}
                    </Typography>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};

export default ExchangeRatesTable;