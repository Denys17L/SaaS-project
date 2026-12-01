
import { useState } from "react";
import { CheckCircle2, XCircle, Users, Plus } from "lucide-react";
import { MEMBERS } from "../data/mock";
import { useClub } from "../store/ClubContext";

type Props = { dark: boolean };

const money = (n: number) =>
  new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 0,
  }).format(n);

export default function ProposalsPage({ dark }: Props) {
  const { proposals, addProposal, vote, me } = useClub();

  const [form, setForm] = useState({ title: "", amount: "", deadline: "" });
  const [error, setError] = useState("");

  const card = dark ? "bg-[#192A40] border-[#2A3D55]" : "bg-white border-gray-200";
  const text = dark ? "text-white" : "text-[#1D2939]";
  const muted = dark ? "text-gray-400" : "text-gray-500";
  const input = dark ? "bg-[#101D30] border-[#2A3D55] text-white" : "bg-white border-gray-200 text-gray-800";

  function submit(e: React.FormEvent) {
    e.preventDefault();

    if (form.title.trim().length < 3 || !(Number(form.amount) > 0) || !form.deadline) {
      setError("Uzupełnij tytuł (min. 3 znaki), kwotę > 0 i termin.");
      return;
    }

    addProposal({
      title: form.title.trim(),
      amount: Number(form.amount),
      deadline: form.deadline,
    });

    setForm({ title: "", amount: "", deadline: "" });
    setError("");
  }

  function simulateVote(id: string) {
    const otherVoter = "0xSIM-" + crypto.randomUUID();
    vote(id, Math.random() > 0.3, otherVoter);
  }

  return (
    <div className="space-y-7">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>Propozycje</h1>
        <p className={`mt-1 text-sm ${muted}`}>Zgłaszaj inicjatywy i podejmuj wspólne decyzje.</p>
      </div>

      <div className={`rounded-2xl border p-5 ${card}`}>
        <h2 className={`mb-4 font-semibold ${text}`}>Zgłoś nową propozycję</h2>

        <form onSubmit={submit} className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <input
            className={`rounded-xl border px-3 py-3 text-sm ${input}`}
            placeholder="Tytuł propozycji"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            className={`rounded-xl border px-3 py-3 text-sm ${input}`}
            type="number"
            min="1"
            placeholder="Kwota (PLN)"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
          <input
            className={`rounded-xl border px-3 py-3 text-sm ${input}`}
            type="date"
            min={new Date().toISOString().slice(0, 10)}
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
          />

          <button className="flex items-center justify-center gap-2 rounded-xl bg-[#1D3B64] px-4 py-3 text-sm font-medium text-white md:col-span-3">
            <Plus size={17} /> Zgłoś propozycję
          </button>

          {error && <p role="alert" className="text-sm text-red-500 md:col-span-3">{error}</p>}
        </form>
      </div>

      <div className="space-y-4">
        {proposals.map((proposal) => {
          const voted = [...proposal.votesFor, ...proposal.votesAgainst].includes(me.address);
          const total = proposal.votesFor.length + proposal.votesAgainst.length;
          const percentage = total ? (proposal.votesFor.length / total) * 100 : 0;

          return (
            <article key={proposal.id} className={`rounded-2xl border p-5 ${card}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className={`text-lg font-semibold ${text}`}>{proposal.title}</h3>
                  <p className={`mt-1 text-xs ${muted}`}>
                    Autor: {proposal.author} · Termin: {proposal.deadline}
                  </p>
                </div>

                <span className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                  proposal.status === "aktywna"
                    ? "bg-blue-500/10 text-blue-500"
                    : proposal.status === "przyjęta"
                      ? "bg-green-500/10 text-green-500"
                      : "bg-red-500/10 text-red-500"
                }`}>
                  {proposal.status}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap justify-between gap-3">
                <div>
                  <p className={`text-xs ${muted}`}>Wnioskowana kwota</p>
                  <p className={`mt-1 text-xl font-bold ${text}`}>{money(proposal.amount)}</p>
                </div>
                <div>
                  <p className={`text-xs ${muted}`}>Liczba głosów</p>
                  <p className={`mt-1 text-xl font-bold ${text}`}>{total}/{MEMBERS}</p>
                </div>
              </div>

              <div className="mt-4">
                <div className={`h-2 overflow-hidden rounded-full ${dark ? "bg-[#101D30]" : "bg-gray-100"}`}>
                  <div className="h-full rounded-full bg-green-500" style={{ width: `${percentage}%` }} />
                </div>
                <div className={`mt-2 flex justify-between text-xs ${muted}`}>
                  <span>Za: {proposal.votesFor.length}</span>
                  <span>Przeciw: {proposal.votesAgainst.length}</span>
                </div>
              </div>

              {proposal.status === "aktywna" && (
                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    disabled={voted}
                    onClick={() => vote(proposal.id, true)}
                    className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm text-white disabled:opacity-40"
                  >
                    <CheckCircle2 size={17} /> Za
                  </button>

                  <button
                    disabled={voted}
                    onClick={() => vote(proposal.id, false)}
                    className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm text-white disabled:opacity-40"
                  >
                    <XCircle size={17} /> Przeciw
                  </button>

                  <button
                    onClick={() => simulateVote(proposal.id)}
                    className="rounded-xl border border-gray-500/30 px-4 py-2.5 text-sm"
                  >
                    Symuluj głos członka
                  </button>
                </div>
              )}

              {voted && (
                <p className="mt-3 text-xs text-green-500">
                  Twój głos został już zarejestrowany.
                </p>
              )}

              {proposal.status !== "aktywna" && (
                <p className={`mt-4 text-sm ${muted}`}>
                  Głosowanie zakończone. Status: {proposal.status}.
                </p>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
