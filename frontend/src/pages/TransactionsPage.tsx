
import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Search,
  Filter,
  Wallet,
  TrendingUp,
  TrendingDown,
  CalendarDays,
  ArrowDownToLine,
} from "lucide-react";

type Transaction = {
  id: number;
  title: string;
  category: string;
  date: string;
  amount: number;
  type: "income" | "expense";
  author: string;
};

type TransactionsPageProps = {
  dark: boolean;
};

const initialTransactions: Transaction[] = [
  {
    id: 1,
    title: "Składki członkowskie",
    category: "Składki",
    date: "2026-11-20",
    amount: 2500,
    type: "income",
    author: "Jan Kowalski",
  },
  {
    id: 2,
    title: "Organizacja wydarzenia",
    category: "Wydarzenia",
    date: "2026-11-19",
    amount: 850,
    type: "expense",
    author: "Anna Nowak",
  },
  {
    id: 3,
    title: "Dotacja uczelniana",
    category: "Dotacje",
    date: "2026-11-17",
    amount: 5000,
    type: "income",
    author: "Jan Kowalski",
  },
  {
    id: 4,
    title: "Materiały promocyjne",
    category: "Marketing",
    date: "2026-11-15",
    amount: 320,
    type: "expense",
    author: "Piotr Wiśniewski",
  },
  {
    id: 5,
    title: "Zakup sprzętu",
    category: "Sprzęt",
    date: "2026-11-12",
    amount: 1200,
    type: "expense",
    author: "Anna Nowak",
  },
  {
    id: 6,
    title: "Sponsor wydarzenia",
    category: "Sponsoring",
    date: "2026-11-10",
    amount: 1800,
    type: "income",
    author: "Jan Kowalski",
  },
  {
    id: 7,
    title: "Materiały biurowe",
    category: "Administracja",
    date: "2026-11-08",
    amount: 145,
    type: "expense",
    author: "Piotr Wiśniewski",
  },
];

export default function TransactionsPage({
  dark,
}: TransactionsPageProps) {
  const [transactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesSearch =
        transaction.title.toLowerCase().includes(search.toLowerCase()) ||
        transaction.author.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        typeFilter === "all" || transaction.type === typeFilter;

      const matchesCategory =
        categoryFilter === "all" ||
        transaction.category === categoryFilter;

      return matchesSearch && matchesType && matchesCategory;
    });
  }, [transactions, search, typeFilter, categoryFilter]);

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const categories = Array.from(
    new Set(transactions.map((item) => item.category))
  );

  const cardClass = dark
    ? "bg-[#192A40] border-[#2A3D55]"
    : "bg-white border-gray-200";

  const textClass = dark ? "text-white" : "text-[#1D2939]";
  const mutedClass = dark ? "text-gray-400" : "text-gray-500";

  const inputClass = dark
    ? "bg-[#101D30] border-[#2A3D55] text-white"
    : "bg-white border-gray-200 text-gray-800";

  const formatMoney = (amount: number) =>
    new Intl.NumberFormat("pl-PL", {
      style: "currency",
      currency: "PLN",
      maximumFractionDigits: 0,
    }).format(amount);

  const formatDate = (date: string) =>
    new Date(`${date}T12:00:00`).toLocaleDateString("pl-PL");

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className={`text-2xl font-bold ${textClass}`}>
            Transakcje
          </h1>
          <p className={`mt-1 text-sm ${mutedClass}`}>
            Historia wszystkich przychodów i wydatków organizacji.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-medium transition hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
        >
          <ArrowDownToLine size={17} />
          Eksportuj
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className={`rounded-2xl border p-5 ${cardClass}`}>
          <div className="flex items-center justify-between">
            <span className={`text-sm ${mutedClass}`}>
              Wszystkie transakcje
            </span>
            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
              <Wallet size={21} />
            </div>
          </div>
          <h2 className={`mt-4 text-2xl font-bold ${textClass}`}>
            {transactions.length}
          </h2>
          <p className={`mt-1 text-xs ${mutedClass}`}>
            Zarejestrowane operacje
          </p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardClass}`}>
          <div className="flex items-center justify-between">
            <span className={`text-sm ${mutedClass}`}>
              Łączne przychody
            </span>
            <div className="rounded-xl bg-green-500/10 p-3 text-green-500">
              <TrendingUp size={21} />
            </div>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-green-500">
            {formatMoney(totalIncome)}
          </h2>
          <p className={`mt-1 text-xs ${mutedClass}`}>
            Wszystkie wpływy
          </p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardClass}`}>
          <div className="flex items-center justify-between">
            <span className={`text-sm ${mutedClass}`}>
              Łączne wydatki
            </span>
            <div className="rounded-xl bg-red-500/10 p-3 text-red-500">
              <TrendingDown size={21} />
            </div>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-red-500">
            {formatMoney(totalExpenses)}
          </h2>
          <p className={`mt-1 text-xs ${mutedClass}`}>
            Wszystkie wydatki
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className={`rounded-2xl border p-5 ${cardClass}`}>
        <div className="mb-4 flex items-center gap-2">
          <Filter size={18} className={mutedClass} />
          <h3 className={`font-semibold ${textClass}`}>
            Filtry transakcji
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative">
            <Search
              size={17}
              className={`absolute left-3 top-1/2 -translate-y-1/2 ${mutedClass}`}
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Szukaj transakcji..."
              className={`w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 ${inputClass}`}
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className={`rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500 ${inputClass}`}
          >
            <option value="all">Wszystkie typy</option>
            <option value="income">Przychody</option>
            <option value="expense">Wydatki</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className={`rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500 ${inputClass}`}
          >
            <option value="all">Wszystkie kategorie</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Transactions table */}
      <div className={`overflow-hidden rounded-2xl border ${cardClass}`}>
        <div className="flex items-center justify-between border-b border-inherit p-5">
          <div>
            <h3 className={`font-semibold ${textClass}`}>
              Historia transakcji
            </h3>
            <p className={`mt-1 text-xs ${mutedClass}`}>
              Znaleziono: {filteredTransactions.length} operacji
            </p>
          </div>

          <CalendarDays size={20} className={mutedClass} />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className={dark ? "bg-[#142338]" : "bg-gray-50"}>
              <tr className={`text-xs ${mutedClass}`}>
                <th className="px-5 py-4 font-medium">Transakcja</th>
                <th className="px-5 py-4 font-medium">Kategoria</th>
                <th className="px-5 py-4 font-medium">Data</th>
                <th className="px-5 py-4 font-medium">Autor</th>
                <th className="px-5 py-4 text-right font-medium">Kwota</th>
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className={`border-t ${
                    dark
                      ? "border-[#2A3D55] hover:bg-[#20344D]"
                      : "border-gray-100 hover:bg-gray-50"
                  } transition`}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`rounded-xl p-2 ${
                          transaction.type === "income"
                            ? "bg-green-500/10 text-green-500"
                            : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        {transaction.type === "income" ? (
                          <ArrowDownLeft size={18} />
                        ) : (
                          <ArrowUpRight size={18} />
                        )}
                      </div>

                      <span className={`text-sm font-medium ${textClass}`}>
                        {transaction.title}
                      </span>
                    </div>
                  </td>

                  <td className={`px-5 py-4 text-sm ${mutedClass}`}>
                    {transaction.category}
                  </td>

                  <td className={`px-5 py-4 text-sm ${mutedClass}`}>
                    {formatDate(transaction.date)}
                  </td>

                  <td className={`px-5 py-4 text-sm ${mutedClass}`}>
                    {transaction.author}
                  </td>

                  <td
                    className={`px-5 py-4 text-right text-sm font-semibold ${
                      transaction.type === "income"
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {formatMoney(transaction.amount)}
                  </td>
                </tr>
              ))}

              {filteredTransactions.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className={`px-5 py-12 text-center text-sm ${mutedClass}`}
                  >
                    Nie znaleziono transakcji.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
