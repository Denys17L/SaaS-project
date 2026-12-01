
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  LockKeyhole,
  ArrowUpRight,
  ArrowDownLeft,
  Clock3,
  Vote,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useClub } from "../store/ClubContext";

type Props = {
  dark: boolean;
};

const chartData = [
  { month: "Lip", income: 1200, expenses: 600 },
  { month: "Sie", income: 2100, expenses: 900 },
  { month: "Wrz", income: 2800, expenses: 1200 },
  { month: "Paź", income: 3400, expenses: 1500 },
  { month: "Lis", income: 3900, expenses: 1050 },
  { month: "Gru", income: 4200, expenses: 1700 },
];

function money(value: number) {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Dashboard({ dark }: Props) {
  const {
    txs,
    proposals,
    income,
    expenses,
    reserved,
    balance,
    me,
  } = useClub();

  const card = dark
    ? "bg-[#192A40] border-[#2A3D55]"
    : "bg-white border-gray-200";

  const heading = dark ? "text-white" : "text-[#1D2939]";
  const muted = dark ? "text-gray-400" : "text-gray-500";

  const activeProposals = proposals.filter(
    (proposal) => proposal.status === "aktywna"
  );

  const stats = [
    {
      title: "Dostępne środki",
      value: money(balance),
      icon: Wallet,
      color: "text-blue-500",
      background: "bg-blue-500/10",
    },
    {
      title: "Zarezerwowane środki",
      value: money(reserved),
      icon: LockKeyhole,
      color: "text-purple-500",
      background: "bg-purple-500/10",
    },
    {
      title: "Przychody",
      value: money(income),
      icon: TrendingUp,
      color: "text-green-500",
      background: "bg-green-500/10",
    },
    {
      title: "Wydatki",
      value: money(expenses),
      icon: TrendingDown,
      color: "text-red-500",
      background: "bg-red-500/10",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className={`text-2xl font-bold ${heading}`}>
            Dashboard
          </h1>
          <p className={`mt-1 text-sm ${muted}`}>
            Przegląd finansów i aktywności organizacji.
          </p>
        </div>

        <span className="w-fit rounded-full bg-green-500/10 px-3 py-2 text-xs font-medium text-green-500">
          System aktywny
        </span>
      </div>

      {/* Welcome */}
      <div className="rounded-2xl bg-gradient-to-r from-[#1D3B64] to-[#345C91] p-6 text-white sm:p-8">
        <p className="text-sm text-blue-100">
          Panel organizacji
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          Witaj w CampusDAO!
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100">
          Zarządzaj budżetem, uczestnicz w głosowaniach i
          sprawdzaj historię decyzji organizacji w jednym miejscu.
        </p>

        <div className="mt-5 flex flex-wrap gap-2 text-xs">
          <span className="rounded-lg bg-white/10 px-3 py-2">
            Rola: {me.role}
          </span>
          <span className="rounded-lg bg-white/10 px-3 py-2">
            Tryb demonstracyjny
          </span>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className={`rounded-2xl border p-5 ${card}`}
            >
              <div className="flex items-center justify-between">
                <p className={`text-sm ${muted}`}>
                  {stat.title}
                </p>

                <div className={`rounded-xl p-3 ${stat.background} ${stat.color}`}>
                  <Icon size={21} />
                </div>
              </div>

              <h3 className={`mt-4 text-2xl font-bold ${heading}`}>
                {stat.value}
              </h3>
            </div>
          );
        })}
      </div>

      {/* Chart and proposals */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className={`rounded-2xl border p-5 xl:col-span-2 ${card}`}>
          <div className="mb-5">
            <h3 className={`font-semibold ${heading}`}>
              Aktywność finansowa
            </h3>
            <p className={`mt-1 text-xs ${muted}`}>
              Przykładowe dane miesięczne
            </p>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#23845B" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#23845B" stopOpacity={0} />
                  </linearGradient>

                  <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C65353" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#C65353" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={dark ? "#334155" : "#E5E7EB"}
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  tick={{ fill: dark ? "#9CA3AF" : "#6B7280", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{ fill: dark ? "#9CA3AF" : "#6B7280", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{
                    background: dark ? "#192A40" : "#FFFFFF",
                    border: "1px solid #334155",
                    borderRadius: 12,
                    color: dark ? "#FFFFFF" : "#1D2939",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="income"
                  name="Przychody"
                  stroke="#23845B"
                  strokeWidth={2}
                  fill="url(#incomeGradient)"
                />

                <Area
                  type="monotone"
                  dataKey="expenses"
                  name="Wydatki"
                  stroke="#C65353"
                  strokeWidth={2}
                  fill="url(#expenseGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`rounded-2xl border p-5 ${card}`}>
          <div className="flex items-center justify-between">
            <h3 className={`font-semibold ${heading}`}>
              Aktywne propozycje
            </h3>
            <Vote size={19} className="text-blue-500" />
          </div>

          <div className="mt-5 space-y-4">
            {activeProposals.length === 0 && (
              <p className={`text-sm ${muted}`}>
                Brak aktywnych propozycji.
              </p>
            )}

            {activeProposals.slice(0, 4).map((proposal) => (
              <div
                key={proposal.id}
                className={`rounded-xl p-3 ${dark ? "bg-[#101D30]" : "bg-gray-50"}`}
              >
                <p className={`text-sm font-medium ${heading}`}>
                  {proposal.title}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <span className={`text-xs ${muted}`}>
                    {proposal.votesFor.length + proposal.votesAgainst.length} głosów
                  </span>
                  <span className="text-xs font-semibold text-blue-500">
                    {money(proposal.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent transactions */}
      <div className={`overflow-hidden rounded-2xl border ${card}`}>
        <div className="flex items-center justify-between p-5">
          <div>
            <h3 className={`font-semibold ${heading}`}>
              Ostatnie transakcje
            </h3>
            <p className={`mt-1 text-xs ${muted}`}>
              Najnowsze operacje finansowe
            </p>
          </div>
          <Clock3 size={20} className={muted} />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] text-left">
            <thead className={dark ? "bg-[#142338]" : "bg-gray-50"}>
              <tr className={`text-xs ${muted}`}>
                <th className="px-5 py-3 font-medium">Nazwa</th>
                <th className="px-5 py-3 font-medium">Data</th>
                <th className="px-5 py-3 text-right font-medium">Kwota</th>
              </tr>
            </thead>

            <tbody>
              {txs.slice(0, 4).map((transaction) => (
                <tr
                  key={transaction.id}
                  className={`border-t ${
                    dark ? "border-[#2A3D55]" : "border-gray-100"
                  }`}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`rounded-lg p-2 ${
                          transaction.type === "income"
                            ? "bg-green-500/10 text-green-500"
                            : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        {transaction.type === "income" ? (
                          <ArrowDownLeft size={17} />
                        ) : (
                          <ArrowUpRight size={17} />
                        )}
                      </div>

                      <span className={`text-sm font-medium ${heading}`}>
                        {transaction.title}
                      </span>
                    </div>
                  </td>

                  <td className={`px-5 py-4 text-sm ${muted}`}>
                    {transaction.date}
                  </td>

                  <td
                    className={`px-5 py-4 text-right text-sm font-semibold ${
                      transaction.type === "income"
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {money(transaction.amount)}
                  </td>
                </tr>
              ))}

              {txs.length === 0 && (
                <tr>
                  <td colSpan={3} className={`p-8 text-center text-sm ${muted}`}>
                    Brak transakcji.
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
