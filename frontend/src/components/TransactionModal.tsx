
import { useState } from "react";
import { X, ArrowDownLeft, ArrowUpRight } from "lucide-react";

export type Transaction = {
  id: number;
  title: string;
  category: string;
  date: string;
  amount: number;
  type: "income" | "expense";
};

type TransactionModalProps = {
  dark: boolean;
  onClose: () => void;
  onAdd: (transaction: Transaction) => void;
};

export default function TransactionModal({
  dark,
  onClose,
  onAdd,
}: TransactionModalProps) {
  const [type, setType] = useState<"income" | "expense">("income");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Członkostwo");
  const [amount, setAmount] = useState("");

  const panel = dark
    ? "bg-[#182840] text-white"
    : "bg-white text-slate-800";

  const muted = dark ? "text-slate-400" : "text-slate-500";

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const numericAmount = Number(amount);

    if (!title.trim() || !numericAmount || numericAmount <= 0) {
      return;
    }

    onAdd({
      id: Date.now(),
      title: title.trim(),
      category,
      date: new Date().toLocaleDateString("pl-PL"),
      amount: numericAmount,
      type,
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className={`w-full max-w-lg rounded-2xl p-6 shadow-2xl ${panel}`}>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Nowa transakcja</h2>
            <p className={`mt-1 text-sm ${muted}`}>
              Dodaj przychód lub wydatek organizacji.
            </p>
          </div>

          <button onClick={onClose} className="rounded-lg p-2 hover:bg-slate-500/10">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setType("income")}
              className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold ${
                type === "income"
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-500"
                  : dark ? "border-slate-600" : "border-slate-200"
              }`}
            >
              <ArrowDownLeft size={18} />
              Przychód
            </button>

            <button
              type="button"
              onClick={() => setType("expense")}
              className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold ${
                type === "expense"
                  ? "border-red-500 bg-red-500/10 text-red-400"
                  : dark ? "border-slate-600" : "border-slate-200"
              }`}
            >
              <ArrowUpRight size={18} />
              Wydatek
            </button>
          </div>

          <div>
            <label className={`mb-2 block text-sm font-medium ${muted}`}>
              Nazwa transakcji
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Np. Składki członkowskie"
              required
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500 ${
                dark ? "border-slate-600 bg-slate-700" : "border-slate-200 bg-slate-50"
              }`}
            />
          </div>

          <div>
            <label className={`mb-2 block text-sm font-medium ${muted}`}>
              Kategoria
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500 ${
                dark ? "border-slate-600 bg-slate-700" : "border-slate-200 bg-slate-50"
              }`}
            >
              <option>Członkostwo</option>
              <option>Sponsoring</option>
              <option>Wydarzenia</option>
              <option>Marketing</option>
              <option>Wyposażenie</option>
              <option>Inne</option>
            </select>
          </div>

          <div>
            <label className={`mb-2 block text-sm font-medium ${muted}`}>
              Kwota (PLN)
            </label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              required
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500 ${
                dark ? "border-slate-600 bg-slate-700" : "border-slate-200 bg-slate-50"
              }`}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className={`flex-1 rounded-xl border py-3 text-sm font-semibold ${
                dark ? "border-slate-600" : "border-slate-200"
              }`}
            >
              Anuluj
            </button>

            <button
              type="submit"
              className="flex-1 rounded-xl bg-[#1D3B64] py-3 text-sm font-semibold text-white hover:bg-[#345C91]"
            >
              Dodaj transakcję
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
