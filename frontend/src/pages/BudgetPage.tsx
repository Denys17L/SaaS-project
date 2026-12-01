
import { useState } from "react";
import { Plus, Wallet, TrendingUp, TrendingDown, LockKeyhole } from "lucide-react";
import { useClub } from "../store/ClubContext";

type Props = { dark: boolean };

const money = (n: number) =>
  new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 0,
  }).format(n);

export default function BudgetPage({ dark }: Props) {
  const { txs, income, expenses, reserved, balance, addTx } = useClub();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Wydarzenia");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [error, setError] = useState("");

  const card = dark ? "bg-[#192A40] border-[#2A3D55]" : "bg-white border-gray-200";
  const text = dark ? "text-white" : "text-[#1D2939]";
  const muted = dark ? "text-gray-400" : "text-gray-500";
  const input = dark
    ? "bg-[#101D30] border-[#2A3D55] text-white"
    : "bg-white border-gray-200 text-gray-800";

  function submit(e: React.FormEvent) {
    e.preventDefault();

    const value = Number(amount);

    if (title.trim().length < 3 || !Number.isFinite(value) || value <= 0) {
      setError("Podaj nazwę (min. 3 znaki) i poprawną kwotę.");
      return;
    }

    if (type === "expense" && value > balance) {
      setError("Brak wystarczających dostępnych środków.");
      return;
    }

    addTx({
      title: title.trim(),
      category,
      date: new Date().toISOString().slice(0, 10),
      amount: value,
      type,
    });

    setTitle("");
    setAmount("");
    setError("");
  }

  const cards = [
    { label: "Całkowite przychody", value: income, icon: TrendingUp, color: "text-green-500" },
    { label: "Całkowite wydatki", value: expenses, icon: TrendingDown, color: "text-red-500" },
    { label: "Zarezerwowane środki", value: reserved, icon: LockKeyhole, color: "text-purple-500" },
    { label: "Dostępne środki", value: balance, icon: Wallet, color: "text-blue-500" },
  ];

  return (
    <div className="space-y-7">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>Budżet</h1>
        <p className={`mt-1 text-sm ${muted}`}>Podsumowanie finansowe organizacji.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className={`rounded-2xl border p-5 ${card}`}>
              <div className="flex items-center justify-between">
                <span className={`text-sm ${muted}`}>{item.label}</span>
                <Icon size={21} className={item.color} />
              </div>
              <p className={`mt-4 text-2xl font-bold ${text}`}>{money(item.value)}</p>
            </div>
          );
        })}
      </div>

      <div className={`rounded-2xl border p-5 ${card}`}>
        <h2 className={`text-lg font-semibold ${text}`}>Dodaj transakcję</h2>

        <form onSubmit={submit} className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className={`mb-2 block text-sm ${text}`}>Nazwa operacji</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Np. Wynajem sali"
              className={`w-full rounded-xl border px-4 py-3 text-sm ${input}`}
            />
          </div>

          <div>
            <label className={`mb-2 block text-sm ${text}`}>Kwota (PLN)</label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="500"
              className={`w-full rounded-xl border px-4 py-3 text-sm ${input}`}
            />
          </div>

          <div>
            <label className={`mb-2 block text-sm ${text}`}>Typ</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as "income" | "expense")}
              className={`w-full rounded-xl border px-4 py-3 text-sm ${input}`}
            >
              <option value="income">Przychód</option>
              <option value="expense">Wydatek</option>
            </select>
          </div>

          <div>
            <label className={`mb-2 block text-sm ${text}`}>Kategoria</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={`w-full rounded-xl border px-4 py-3 text-sm ${input}`}
            >
              <option>Wydarzenia</option>
              <option>Marketing</option>
              <option>Sprzęt</option>
              <option>Administracja</option>
              <option>Przychód</option>
              <option>Dotacje</option>
              <option>Sponsoring</option>
            </select>
          </div>

          {error && <p className="text-sm text-red-500 md:col-span-2">{error}</p>}

          <button className="flex items-center justify-center gap-2 rounded-xl bg-[#1D3B64] px-4 py-3 text-sm font-medium text-white md:col-span-2">
            <Plus size={18} /> Dodaj transakcję
          </button>
        </form>
      </div>

      <div className={`overflow-hidden rounded-2xl border ${card}`}>
        <div className="p-5">
          <h2 className={`font-semibold ${text}`}>Podsumowanie operacji</h2>
          <p className={`mt-1 text-xs ${muted}`}>Wszystkie zarejestrowane transakcje</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[550px] text-left">
            <thead className={dark ? "bg-[#142338]" : "bg-gray-50"}>
              <tr className={`text-xs ${muted}`}>
                <th className="px-5 py-3">Nazwa</th>
                <th className="px-5 py-3">Kategoria</th>
                <th className="px-5 py-3">Data</th>
                <th className="px-5 py-3 text-right">Kwota</th>
              </tr>
            </thead>
            <tbody>
              {txs.map((tx) => (
                <tr key={tx.id} className="border-t border-gray-500/10">
                  <td className={`px-5 py-4 text-sm ${text}`}>{tx.title}</td>
                  <td className={`px-5 py-4 text-sm ${muted}`}>{tx.category}</td>
                  <td className={`px-5 py-4 text-sm ${muted}`}>{tx.date}</td>
                  <td className={`px-5 py-4 text-right text-sm font-semibold ${tx.type === "income" ? "text-green-500" : "text-red-500"}`}>
                    {tx.type === "income" ? "+" : "−"}{money(tx.amount)}
                  </td>
                </tr>
              ))}
              {txs.length === 0 && (
                <tr><td colSpan={4} className={`p-8 text-center ${muted}`}>Brak transakcji.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
