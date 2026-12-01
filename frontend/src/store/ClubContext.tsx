
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";

import {
  seedTx,
  seedProposals,
  MEMBERS,
  QUORUM,
  THRESHOLD,
  type Tx,
  type Proposal,
  type LedgerEvent,
} from "../data/mock";

// -------------------------
// Local storage
// -------------------------

function useStored<T>(
  key: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) as T : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// -------------------------
// SHA-256
// -------------------------

export async function sha256(text: string): Promise<string> {
  const buffer = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text)
  );

  return (
    "0x" +
    Array.from(new Uint8Array(buffer))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("")
  );
}

// -------------------------
// Types
// -------------------------

type MemberRole = "członek" | "skarbnik" | "obserwator";

type Member = {
  address: string;
  role: MemberRole;
};

type ClubState = {
  txs: Tx[];
  proposals: Proposal[];
  ledger: LedgerEvent[];
  me: Member;

  income: number;
  expenses: number;
  reserved: number;
  balance: number;

  setMe: Dispatch<SetStateAction<Member>>;

  addTx: (transaction: Omit<Tx, "id">) => void;
  removeTx: (id: string) => void;

  addProposal: (
    proposal: Pick<Proposal, "title" | "amount" | "deadline">
  ) => void;

  vote: (id: string, support: boolean, voter?: string) => void;
};

// -------------------------
// Helpers
// -------------------------

const uid = () => crypto.randomUUID();

// -------------------------
// Main state
// -------------------------

function useClubState(): ClubState {
  const [txs, setTxs] = useStored<Tx[]>("cd_tx", seedTx);

  const [proposals, setProposals] = useStored<Proposal[]>(
    "cd_proposals",
    seedProposals
  );

  const [ledger, setLedger] = useStored<LedgerEvent[]>(
    "cd_ledger",
    []
  );

  const [me, setMe] = useStored<Member>("cd_me", {
    address: "0xDEMO" + uid().slice(0, 6),
    role: "członek",
  });

  // Kolejka zdarzeń blockchain simulation
  const chain = useRef<Promise<string>>(
    Promise.resolve(ledger.at(-1)?.hash ?? "0x0")
  );

  // -------------------------
  // Record event
  // -------------------------

  function record(type: string, payload: unknown) {
    chain.current = chain.current
      .catch(() => "0x0")
      .then(async (previousHash) => {
        const at = new Date().toISOString();

        const hash = await sha256(
          previousHash + type + JSON.stringify(payload) + at
        );

        const event: LedgerEvent = {
          id: uid(),
          type,
          payload,
          at,
          prevHash: previousHash,
          hash,
        };

        setLedger((current) => [...current, event]);

        return hash;
      });
  }

  // -------------------------
  // Financial calculations
  // -------------------------

  const income = txs
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const expenses = txs
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const reserved = proposals
    .filter((proposal) => proposal.status === "przyjęta")
    .reduce((sum, proposal) => sum + proposal.amount, 0);

  const balance = income - expenses - reserved;

  // -------------------------
  // Add transaction
  // -------------------------

  function addTx(transaction: Omit<Tx, "id">) {
    if (
      !transaction.title.trim() ||
      !Number.isFinite(transaction.amount) ||
      transaction.amount <= 0
    ) {
      return;
    }

    const newTransaction: Tx = {
      ...transaction,
      id: uid(),
    };

    setTxs((current) => [newTransaction, ...current]);

    record("TX_ADDED", newTransaction);
  }

  // -------------------------
  // Remove transaction
  // -------------------------

  function removeTx(id: string) {
    const transaction = txs.find((item) => item.id === id);

    if (!transaction) return;

    setTxs((current) =>
      current.filter((item) => item.id !== id)
    );

    record("TX_REMOVED", {
      id,
      transaction,
    });
  }

  // -------------------------
  // Create proposal
  // -------------------------

  function addProposal(
    proposal: Pick<Proposal, "title" | "amount" | "deadline">
  ) {
    if (
      proposal.title.trim().length < 3 ||
      !Number.isFinite(proposal.amount) ||
      proposal.amount <= 0 ||
      !proposal.deadline
    ) {
      return;
    }

    const newProposal: Proposal = {
      ...proposal,
      id: uid(),
      title: proposal.title.trim(),
      author: me.address,
      votesFor: [],
      votesAgainst: [],
      status: "aktywna",
    };

    setProposals((current) => [newProposal, ...current]);

    record("PROPOSAL_CREATED", newProposal);
  }

  // -------------------------
  // Voting
  // -------------------------

  function vote(
    id: string,
    support: boolean,
    voter: string = me.address
  ) {
    const proposal = proposals.find((item) => item.id === id);

    if (!proposal || proposal.status !== "aktywna") return;

    const alreadyVoted = [
      ...proposal.votesFor,
      ...proposal.votesAgainst,
    ].includes(voter);

    if (alreadyVoted) return;

    const updatedProposal: Proposal = {
      ...proposal,
      votesFor: support
        ? [...proposal.votesFor, voter]
        : proposal.votesFor,
      votesAgainst: support
        ? proposal.votesAgainst
        : [...proposal.votesAgainst, voter],
    };

    const totalVotes =
      updatedProposal.votesFor.length +
      updatedProposal.votesAgainst.length;

    const requiredVotes = Math.ceil(MEMBERS * QUORUM);

    if (totalVotes >= requiredVotes) {
      const supportRatio =
        updatedProposal.votesFor.length / totalVotes;

      updatedProposal.status =
        supportRatio > THRESHOLD ? "przyjęta" : "odrzucona";
    }

    setProposals((current) =>
      current.map((item) =>
        item.id === id ? updatedProposal : item
      )
    );

    record("VOTE_CAST", {
      proposalId: id,
      support,
      voter,
      votesFor: updatedProposal.votesFor.length,
      votesAgainst: updatedProposal.votesAgainst.length,
      status: updatedProposal.status,
    });
  }

  return {
    txs,
    proposals,
    ledger,
    me,
    setMe,

    income,
    expenses,
    reserved,
    balance,

    addTx,
    removeTx,
    addProposal,
    vote,
  };
}

// -------------------------
// Context
// -------------------------

const ClubContext = createContext<ClubState | null>(null);

export function ClubProvider({
  children,
}: {
  children: ReactNode;
}) {
  const clubState = useClubState();

  return (
    <ClubContext.Provider value={clubState}>
      {children}
    </ClubContext.Provider>
  );
}

// -------------------------
// Hook
// -------------------------

export function useClub() {
  const context = useContext(ClubContext);

  if (!context) {
    throw new Error("useClub musi być używany wewnątrz ClubProvider");
  }

  return context;
}
