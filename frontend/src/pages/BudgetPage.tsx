
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Lock,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

type BudgetPageProps = {
  dark: boolean;
};

const transactions = [
  { name: "Składki członkowskie", category: "Członkostwo", date: "23.11.2026", amount: 2400, type: "income" },
  { name: "Materiały promocyjne", category: "Marketing", date: "21.11.2026", amount: 650, type: "expense" },
  { name: "Sponsor wydarzenia", category: "Sponsoring", date: "19.11.2026", amount: 1500, type: "income" },
  { name: "Wynajem sali", category: "Wydarzenia", date: "17.11.2026", amount: 400, type: "expense" },
  { name: "Zakup sprzętu", category: "Wyposażenie", date: "15.11.2026", amount: 1200, type: "expense" },
];

const categories = [
  { name: "Wydarzenia", amount: 4200, percent: 46, color: "bg-blue-500" },
  { name: "Marketing", amount: 2100, percent: 23, color: "bg-purple-500" },
  { name: "Wyposażenie", amount: 1700, percent: 19, color: "bg-emerald-500" },
  { name: "Inne", amount: 1150, percent: 12, color: "bg-amber-500" },
];

export default function BudgetPage({ dark }: BudgetPageProps) {
  const panel = dark
    ? "bg-[#182840] border-slate-700"
    : "bg-white border-slate-100";

  const muted = dark ? "text-slate-400" : "text-slate-500";

  return (
    <div className="p-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Budżet organizacji</h2>
          <p className={`mt-1 text-sm ${muted}`}>
            Zarządzaj środkami i kontroluj wydatki organizacji.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-[#1D3B64] px-4 py-3 text-sm font-semibold text-white hover:bg-[#345C91]">
          <Plus size={18} />
          Dodaj transakcję
        </button>
      </div>

      <div className="mb-7 grid grid-cols-1 gap-5 md:grid-cols-3">
        <BudgetCard
          title="Całkowite saldo"
          value="15 650 zł"
          description="Wszystkie środki organizacji"
          icon={Wallet}
          dark={dark}
        />
        <BudgetCard
          title="Dostępne środki"
          value="12 450 zł"
          description="Środki dostępne do wykorzystania"
          icon={TrendingUp}
          dark={dark}
        />
        <BudgetCard
          title="Zarezerwowane"
          value="3 200 zł"
          description="Środki na zatwierdzone propozycje"
          icon={Lock}
          dark={dark}
        />
      </div>

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">
        <section className={`rounded-2xl border p-6 ${panel}`}>
          <h3 className="font-semibold">Podsumowanie finansowe</h3>
          <p className={`mt-1 text-sm ${muted}`}>Bieżący semestr</p>

          <div className="mt-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-500/10 p-2.5 text-emerald-500">
                  <ArrowUpRight size={20} />
                </div>
                <span className="text-sm">Przychody</span>
              </div>
              <span className="font-semibold text-emerald-500">24 800 zł</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-red-500/10 p-2.5 text-red-400">
                  <ArrowDownRight size={20} />
                </div>
                <span className="text-sm">Wydatki</span>
              </div>
              <span className="font-semibold text-red-400">9 150 zł</span>
            </div>

            <div className={`border-t pt-4 ${dark ? "border-slate-700" : "border-slate-100"}`}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Wynik finansowy</span>
                <span className="text-xl font-bold">+15 650 zł</span>
              </div>
            </div>
          </div>
        </section>

        <section className={`rounded-2xl border p-6 ${panel}`}>
          <h3 className="font-semibold">Wydatki według kategorii</h3>
          <p className={`mt-1 text-sm ${muted}`}>Struktura wydatków organizacji</p>

          <div className="mt-6 space-y-5">
            {categories.map((category) => (
              <div key={category.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span>{category.name}</span>
                  <span className={muted}>
                    {category.amount.toLocaleString("pl-PL")} zł · {category.percent}%
                  </span>
                </div>
                <div className={`h-2.5 overflow-hidden rounded-full ${dark ? "bg-slate-700" : "bg-slate-100"}`}>
                  <div
                    className={`h-full rounded-full ${category.color}`}
                    style={{ width: `${category.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className={`rounded-2xl border p-6 ${panel}`}>
        <div className="mb-5">
          <h3 className="font-semibold">Historia transakcji</h3>
          <p className={`mt-1 text-sm ${muted}`}>
            Wszystkie ostatnie operacje finansowe.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead>
              <tr className={`border-b text-xs ${muted} ${dark ? "border-slate-700" : "border-slate-100"}`}>
                <th className="pb-3 font-medium">Nazwa</th>
                <th className="pb-3 font-medium">Kategoria</th>
                <th className="pb-3 font-medium">Data</th>
                <th className="pb-3 text-right font-medium">Kwota</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr
                  key={transaction.name}
                  className={`border-b last:border-0 ${dark ? "border-slate-700" : "border-slate-50"}`}
                >
                  <td className="py-4 text-sm font-medium">{transaction.name}</td>
                  <td className={`py-4 text-sm ${muted}`}>{transaction.category}</td>
                  <td className={`py-4 text-sm ${muted}`}>{transaction.date}</td>
                  <td className={`py-4 text-right text-sm font-semibold ${
                    transaction.type === "income" ? "text-emerald-500" : "text-red-400"
                  }`}>
                    {transaction.type === "income" ? "+" : "-"}
                    {transaction.amount.toLocaleString("pl-PL")} zł
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function BudgetCard({
  title,
  value,
  description,
  icon: Icon,
  dark,
}: {
  title: string;
  value: string;
  description: string;
  icon: typeof Wallet;
  dark: boolean;
}) {
  return (
    <div className={`rounded-2xl border p-5 ${dark ? "bg-[#182840] border-slate-700" : "bg-white border-slate-100"}`}>
      <div className="mb-5 flex items-center justify-between">
        <span className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>
          {title}
        </span>
        <div className="rounded-xl bg-blue-500/10 p-2.5 text-blue-500">
          <Icon size={19} />
        </div>
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className={`mt-2 text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}>
        {description}
      </p>
    </div>
  );
}
