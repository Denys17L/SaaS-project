
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Vote,
  Clock3,
  CheckCircle2,
  XCircle,
  Users,
  Wallet,
  CalendarDays,
  X,
} from "lucide-react";

type ProposalStatus = "active" | "approved" | "rejected" | "completed";

type Proposal = {
  id: number;
  title: string;
  description: string;
  author: string;
  category: string;
  amount: number;
  votesFor: number;
  votesAgainst: number;
  totalVoters: number;
  deadline: string;
  status: ProposalStatus;
};

type ProposalsPageProps = {
  dark: boolean;
};

const initialProposals: Proposal[] = [
  {
    id: 1,
    title: "Organizacja konferencji technologicznej",
    description:
      "Organizacja wydarzenia poświęconego nowym technologiom, blockchainowi i sztucznej inteligencji.",
    author: "Jan Kowalski",
    category: "Wydarzenia",
    amount: 3500,
    votesFor: 18,
    votesAgainst: 4,
    totalVoters: 30,
    deadline: "2026-11-28",
    status: "active",
  },
  {
    id: 2,
    title: "Zakup nowego sprzętu",
    description:
      "Zakup projektora i dodatkowego wyposażenia do sali spotkań organizacji.",
    author: "Anna Nowak",
    category: "Sprzęt",
    amount: 1800,
    votesFor: 24,
    votesAgainst: 3,
    totalVoters: 30,
    deadline: "2026-11-18",
    status: "approved",
  },
  {
    id: 3,
    title: "Kampania promocyjna",
    description:
      "Przygotowanie materiałów promocyjnych oraz kampanii w mediach społecznościowych.",
    author: "Piotr Wiśniewski",
    category: "Marketing",
    amount: 900,
    votesFor: 7,
    votesAgainst: 15,
    totalVoters: 30,
    deadline: "2026-11-15",
    status: "rejected",
  },
  {
    id: 4,
    title: "Warsztaty programistyczne",
    description:
      "Cykl warsztatów z programowania dla nowych członków organizacji.",
    author: "Maria Zielińska",
    category: "Edukacja",
    amount: 1200,
    votesFor: 21,
    votesAgainst: 2,
    totalVoters: 30,
    deadline: "2026-11-10",
    status: "completed",
  },
];

const formatMoney = (amount: number) =>
  new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 0,
  }).format(amount);

const statusLabels: Record<ProposalStatus, string> = {
  active: "W trakcie głosowania",
  approved: "Zatwierdzona",
  rejected: "Odrzucona",
  completed: "Zrealizowana",
};

export default function ProposalsPage({ dark }: ProposalsPageProps) {
  const [proposals, setProposals] = useState(initialProposals);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedProposal, setSelectedProposal] =
    useState<Proposal | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newCategory, setNewCategory] = useState("Wydarzenia");
  const [newAmount, setNewAmount] = useState("");
  const [newDeadline, setNewDeadline] = useState("");

  const cardClass = dark
    ? "bg-[#192A40] border-[#2A3D55]"
    : "bg-white border-gray-200";

  const textClass = dark ? "text-white" : "text-[#1D2939]";
  const mutedClass = dark ? "text-gray-400" : "text-gray-500";

  const inputClass = dark
    ? "bg-[#101D30] border-[#2A3D55] text-white"
    : "bg-white border-gray-200 text-gray-800";

  const filteredProposals = useMemo(() => {
    return proposals.filter((proposal) => {
      const matchesSearch =
        proposal.title.toLowerCase().includes(search.toLowerCase()) ||
        proposal.author.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" || proposal.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [proposals, search, filter]);

  const activeCount = proposals.filter(
    (item) => item.status === "active"
  ).length;

  const approvedCount = proposals.filter(
    (item) => item.status === "approved"
  ).length;

  const totalRequested = proposals
    .filter((item) => item.status === "active")
    .reduce((sum, item) => sum + item.amount, 0);

  const vote = (id: number, choice: "for" | "against") => {
    setProposals((current) =>
      current.map((proposal) => {
        if (proposal.id !== id || proposal.status !== "active") {
          return proposal;
        }

        return {
          ...proposal,
          votesFor:
            proposal.votesFor + (choice === "for" ? 1 : 0),
          votesAgainst:
            proposal.votesAgainst + (choice === "against" ? 1 : 0),
        };
      })
    );

    setSelectedProposal(null);
  };

  const createProposal = () => {
    const amount = Number(newAmount);

    if (
      !newTitle.trim() ||
      !newDescription.trim() ||
      !newAmount ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      !newDeadline
    ) {
      return;
    }

    const proposal: Proposal = {
      id: Date.now(),
      title: newTitle.trim(),
      description: newDescription.trim(),
      author: "Aktualny użytkownik",
      category: newCategory,
      amount,
      votesFor: 0,
      votesAgainst: 0,
      totalVoters: 30,
      deadline: newDeadline,
      status: "active",
    };

    setProposals((current) => [proposal, ...current]);
    setShowCreateModal(false);

    setNewTitle("");
    setNewDescription("");
    setNewCategory("Wydarzenia");
    setNewAmount("");
    setNewDeadline("");
  };

  const getStatusStyle = (status: ProposalStatus) => {
    const styles = {
      active: "bg-blue-500/10 text-blue-500",
      approved: "bg-green-500/10 text-green-500",
      rejected: "bg-red-500/10 text-red-500",
      completed: "bg-purple-500/10 text-purple-500",
    };

    return styles[status];
  };

  const formatDate = (date: string) =>
    new Date(`${date}T12:00:00`).toLocaleDateString("pl-PL");

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className={`text-2xl font-bold ${textClass}`}>
            Propozycje
          </h1>
          <p className={`mt-1 text-sm ${mutedClass}`}>
            Zarządzaj inicjatywami i głosowaniami organizacji.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#1D3B64] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#294F80]"
        >
          <Plus size={18} />
          Utwórz propozycję
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className={`rounded-2xl border p-5 ${cardClass}`}>
          <div className="flex items-center justify-between">
            <span className={`text-sm ${mutedClass}`}>
              Aktywne głosowania
            </span>
            <Vote className="text-blue-500" size={22} />
          </div>
          <h2 className={`mt-4 text-2xl font-bold ${textClass}`}>
            {activeCount}
          </h2>
          <p className={`mt-1 text-xs ${mutedClass}`}>
            Wymagają decyzji członków
          </p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardClass}`}>
          <div className="flex items-center justify-between">
            <span className={`text-sm ${mutedClass}`}>
              Zatwierdzone propozycje
            </span>
            <CheckCircle2 className="text-green-500" size={22} />
          </div>
          <h2 className="mt-4 text-2xl font-bold text-green-500">
            {approvedCount}
          </h2>
          <p className={`mt-1 text-xs ${mutedClass}`}>
            Oczekujące na realizację
          </p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardClass}`}>
          <div className="flex items-center justify-between">
            <span className={`text-sm ${mutedClass}`}>
              Wnioskowany budżet
            </span>
            <Wallet className="text-purple-500" size={22} />
          </div>
          <h2 className={`mt-4 text-2xl font-bold ${textClass}`}>
            {formatMoney(totalRequested)}
          </h2>
          <p className={`mt-1 text-xs ${mutedClass}`}>
            W aktywnych propozycjach
          </p>
        </div>
      </div>

      {/* Search and filters */}
      <div className={`flex flex-col gap-3 rounded-2xl border p-5 md:flex-row ${cardClass}`}>
        <div className="relative flex-1">
          <Search
            size={17}
            className={`absolute left-3 top-1/2 -translate-y-1/2 ${mutedClass}`}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Szukaj propozycji..."
            className={`w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 ${inputClass}`}
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className={`rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500 ${inputClass}`}
        >
          <option value="all">Wszystkie propozycje</option>
          <option value="active">Aktywne</option>
          <option value="approved">Zatwierdzone</option>
          <option value="rejected">Odrzucone</option>
          <option value="completed">Zrealizowane</option>
        </select>
      </div>

      {/* Proposal cards */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {filteredProposals.map((proposal) => {
          const totalVotes =
            proposal.votesFor + proposal.votesAgainst;

          const support =
            totalVotes > 0
              ? (proposal.votesFor / totalVotes) * 100
              : 0;

          return (
            <div
              key={proposal.id}
              className={`rounded-2xl border p-5 ${cardClass}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-500">
                  {proposal.category}
                </span>

                <span
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium ${getStatusStyle(proposal.status)}`}
                >
                  {statusLabels[proposal.status]}
                </span>
              </div>

              <h3 className={`mt-4 text-lg font-semibold ${textClass}`}>
                {proposal.title}
              </h3>

              <p className={`mt-2 min-h-12 text-sm leading-6 ${mutedClass}`}>
                {proposal.description}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div>
                  <p className={`text-xs ${mutedClass}`}>
                    Wnioskowana kwota
                  </p>
                  <p className={`mt-1 font-semibold ${textClass}`}>
                    {formatMoney(proposal.amount)}
                  </p>
                </div>

                <div>
                  <p className={`text-xs ${mutedClass}`}>
                    Termin głosowania
                  </p>
                  <p className={`mt-1 font-semibold ${textClass}`}>
                    {formatDate(proposal.deadline)}
                  </p>
                </div>
              </div>

              {/* Voting progress */}
              <div className="mt-5">
                <div className="mb-2 flex justify-between text-xs">
                  <span className={mutedClass}>Poparcie</span>
                  <span className={textClass}>
                    {Math.round(support)}%
                  </span>
                </div>

                <div className={`h-2 overflow-hidden rounded-full ${dark ? "bg-[#101D30]" : "bg-gray-100"}`}>
                  <div
                    className="h-full rounded-full bg-green-500 transition-all"
                    style={{ width: `${support}%` }}
                  />
                </div>

                <div className={`mt-2 flex justify-between text-xs ${mutedClass}`}>
                  <span>Za: {proposal.votesFor}</span>
                  <span>Przeciw: {proposal.votesAgainst}</span>
                </div>
              </div>

              <div className={`mt-5 flex items-center justify-between border-t pt-4 ${dark ? "border-[#2A3D55]" : "border-gray-100"}`}>
                <div className={`flex items-center gap-2 text-xs ${mutedClass}`}>
                  <Users size={15} />
                  {totalVotes} głosów
                </div>

                <button
                  onClick={() => setSelectedProposal(proposal)}
                  className="rounded-xl bg-[#1D3B64] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#294F80]"
                >
                  {proposal.status === "active"
                    ? "Zobacz i głosuj"
                    : "Zobacz szczegóły"}
                </button>
              </div>
            </div>
          );
        })}

        {filteredProposals.length === 0 && (
          <div className={`rounded-2xl border p-10 text-center xl:col-span-2 ${cardClass}`}>
            <p className={mutedClass}>
              Nie znaleziono propozycji.
            </p>
          </div>
        )}
      </div>

      {/* Proposal details modal */}
      {selectedProposal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${cardClass}`}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className={`text-xs font-medium ${mutedClass}`}>
                  {selectedProposal.category}
                </span>
                <h2 className={`mt-2 text-xl font-bold ${textClass}`}>
                  {selectedProposal.title}
                </h2>
              </div>

              <button
                onClick={() => setSelectedProposal(null)}
                className={`rounded-lg p-2 ${mutedClass} hover:bg-gray-500/10`}
              >
                <X size={20} />
              </button>
            </div>

            <p className={`mt-4 text-sm leading-6 ${mutedClass}`}>
              {selectedProposal.description}
            </p>

            <div className={`mt-5 grid grid-cols-2 gap-4 rounded-xl p-4 ${dark ? "bg-[#101D30]" : "bg-gray-50"}`}>
              <div>
                <p className={`text-xs ${mutedClass}`}>Kwota</p>
                <p className={`mt-1 font-semibold ${textClass}`}>
                  {formatMoney(selectedProposal.amount)}
                </p>
              </div>
              <div>
                <p className={`text-xs ${mutedClass}`}>Autor</p>
                <p className={`mt-1 font-semibold ${textClass}`}>
                  {selectedProposal.author}
                </p>
              </div>
              <div>
                <p className={`text-xs ${mutedClass}`}>Termin</p>
                <p className={`mt-1 font-semibold ${textClass}`}>
                  {formatDate(selectedProposal.deadline)}
                </p>
              </div>
              <div>
                <p className={`text-xs ${mutedClass}`}>Głosy</p>
                <p className={`mt-1 font-semibold ${textClass}`}>
                  {selectedProposal.votesFor + selectedProposal.votesAgainst}
                </p>
              </div>
            </div>

            {selectedProposal.status === "active" ? (
              <>
                <p className={`mt-5 text-sm font-medium ${textClass}`}>
                  Oddaj swój głos:
                </p>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => vote(selectedProposal.id, "for")}
                    className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-medium text-white hover:bg-green-700"
                  >
                    <CheckCircle2 size={17} />
                    Za
                  </button>

                  <button
                    onClick={() => vote(selectedProposal.id, "against")}
                    className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-medium text-white hover:bg-red-700"
                  >
                    <XCircle size={17} />
                    Przeciw
                  </button>
                </div>

                <p className={`mt-3 text-xs ${mutedClass}`}>
                  Demo: głos jest aktualizowany lokalnie, bez połączenia z blockchainem.
                </p>
              </>
            ) : (
              <div className={`mt-5 rounded-xl p-4 text-sm ${dark ? "bg-[#101D30]" : "bg-gray-50"} ${textClass}`}>
                Status: {statusLabels[selectedProposal.status]}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Create proposal modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${cardClass}`}>
            <div className="flex items-center justify-between">
              <h2 className={`text-xl font-bold ${textClass}`}>
                Nowa propozycja
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className={`rounded-lg p-2 ${mutedClass} hover:bg-gray-500/10`}
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className={`mb-2 block text-sm ${textClass}`}>
                  Tytuł propozycji
                </label>
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Np. Organizacja wydarzenia"
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500 ${inputClass}`}
                />
              </div>

              <div>
                <label className={`mb-2 block text-sm ${textClass}`}>
                  Opis
                </label>
                <textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Opisz cel i uzasadnienie propozycji..."
                  rows={4}
                  className={`w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500 ${inputClass}`}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={`mb-2 block text-sm ${textClass}`}>
                    Kategoria
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${inputClass}`}
                  >
                    <option>Wydarzenia</option>
                    <option>Sprzęt</option>
                    <option>Marketing</option>
                    <option>Edukacja</option>
                    <option>Administracja</option>
                  </select>
                </div>

                <div>
                  <label className={`mb-2 block text-sm ${textClass}`}>
                    Kwota (PLN)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    placeholder="1000"
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${inputClass}`}
                  />
                </div>
              </div>

              <div>
                <label className={`mb-2 block text-sm ${textClass}`}>
                  Termin głosowania
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                  value={newDeadline}
                  onChange={(e) => setNewDeadline(e.target.value)}
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${inputClass}`}
                />
              </div>
            </div>

            <button
              onClick={createProposal}
              className="mt-6 w-full rounded-xl bg-[#1D3B64] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#294F80]"
            >
              Utwórz propozycję
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
