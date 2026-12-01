
import { useMemo, useState } from "react";
import { Search, Trash2, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { useClub } from "../store/ClubContext";

type Props = { dark: boolean };

const money = (n: number) =>
  new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 2,
  }).format(n);

export default function TransactionsPage({ dark }: Props) {
  const { txs, removeTx } = useClub();

  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [category, setCategory] = useState("all");

  const card = dark ? "bg-[#192A40] border-[#2A3D55]" : "bg-white border-gray-200";
  const text = dark ? "text-white" : "text-[#1D2939]";
  const muted = dark ? "text-gray-400" : "text-gray-500";
  const input = dark ? "bg-[#101D30] border-[#2A3D55] text-white" : "bg-white border-gray-200 text-gray-800";

  const categories = [...new Set(txs.map((tx) => tx.category))];

  const filtered = useMemo(() => {
    return txs.filter((tx) => {
      const matchSearch = tx.title.toLowerCase().includes(search.toLowerCase());
      const matchType = type === "all" || tx.type === type;
      const matchCategory = category === "all" || tx.category === category;
      return matchSearch && matchType && matchCategory;
    });
  }, [txs, search, type, category]);

  const income = txs.filter((tx) => tx.type === "income").reduce((s, tx) => s + tx.amount, 0);
  const expenses = txs.filter((tx) => tx.type === "expense").reduce((s, tx) => s + tx.amount, 0);

  return (
    <div className="space-y-7">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>Transakcje</h1>
        <p className={`mt-1 text-sm ${muted}`}>Rejestr przychodów i wydatków organizacji.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className={`rounded-2xl border p-5 ${card}`}>
          <p className={`text-sm ${muted}`}>Liczba transakcji</p>
          <p className={`mt-3 text-2xl font-bold ${text}`}>{txs.length}</p>
        </div>
        <div className={`rounded-2xl border p-5 ${card}`}>
          <p className={`text-sm ${muted}`}>Przychody</p>
          <p className="mt-3 text-2xl font-bold text-green-500">{money(income)}</p>
        </div>
        <div className={`rounded-2xl border p-5 ${card}`}>
          <p className={`text-sm ${muted}`}>Wydatki</p>
          <p className="mt-3 text-2xl font-bold text-red-500">{money(expenses)}</p>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 ${card}`}>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative">
            <Search size={17} className={`absolute left-3 top-1/2 -translate-y-1/2 ${muted}`} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Szukaj transakcji..."
              className={`w-full rounded-xl border py-3 pl-10 pr-3 text-sm ${input}`}
            />
          </div>

          <select value={type} onChange={(e) => setType(e.target.value)} className={`rounded-xl border px-3 py-3 text-sm ${input}`}>
            <option value="all">Wszystkie typy</option>
            <option value="income">Przychody</option>
            <option value="expense">Wydatki</option>
          </select>

          <select value={category} onChange={(e) => setCategory(e.target.value)} className={`rounded-xl border px-3 py-3 text-sm ${input}`}>
            <option value="all">Wszystkie kategorie</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
      </div>

      <div className={`overflow-hidden rounded-2xl border ${card}`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className={dark ? "bg-[#142338]" : "bg-gray-50"}>
              <tr className={`text-xs ${muted}`}>
                <th className="px-5 py-4">Transakcja</th>
                <th className="px-5 py-4">Kategoria</th>
                <th className="px-5 py-4">Data</th>
                <th className="px-5 py-4 text-right">Kwota</th>
                <th className="px-5 py-4 text-right">Akcje</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <tr key={tx.id} className="border-t border-gray-500/10">
                  <td className={`px-5 py-4 text-sm font-medium ${text}`}>
                    <span className="flex items-center gap-2">
                      {tx.type === "income" ? <ArrowDownLeft size={17} className="text-green-500" /> : <ArrowUpRight size={17} className="text-red-500" />}
                      {tx.title}
                    </span>
                  </td>
                  <td className={`px-5 py-4 text-sm ${muted}`}>{tx.category}</td>
                  <td className={`px-5 py-4 text-sm ${muted}`}>{tx.date}</td>
                  <td className={`px-5 py-4 text-right text-sm font-semibold ${tx.type === "income" ? "text-green-500" : "text-red-500"}`}>
                    {tx.type === "income" ? "+" : "−"}{money(tx.amount)}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => {
                        if (window.confirm("Czy na pewno usunąć tę transakcję?")) removeTx(tx.id);
                      }}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-500/10"
                      title="Usuń transakcję"
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className={`p-10 text-center text-sm ${muted}`}>Nie znaleziono transakcji.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
