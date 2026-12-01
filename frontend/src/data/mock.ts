
export type Tx = {
  id: string;
  title: string;
  category: string;
  date: string;
  amount: number;
  type: "income" | "expense";
};

export type Proposal = {
  id: string;
  title: string;
  author: string;
  amount: number;
  deadline: string;
  votesFor: string[];
  votesAgainst: string[];
  status: "aktywna" | "przyjęta" | "odrzucona";
};

export type LedgerEvent = {
  id: string;
  type: string;
  payload: unknown;
  at: string;
  prevHash: string;
  hash: string;
};

export const MEMBERS = 3;
export const QUORUM = 0.5;
export const THRESHOLD = 0.5;


export const seedTx: Tx[] = [
  {
    id: "t1",
    title: "Składki członkowskie",
    category: "Przychód",
    date: "2026-11-23",
    amount: 2400,
    type: "income",
  },
  {
    id: "t2",
    title: "Materiały promocyjne",
    category: "Marketing",
    date: "2026-11-21",
    amount: 650,
    type: "expense",
  },
  {
    id: "t3",
    title: "Sponsor wydarzenia",
    category: "Przychód",
    date: "2026-11-19",
    amount: 1500,
    type: "income",
  },
  {
    id: "t4",
    title: "Wynajem sali",
    category: "Wydarzenia",
    date: "2026-11-17",
    amount: 400,
    type: "expense",
  },
];


export const seedProposals: Proposal[] = [
  {
    id: "p1",
    title: "Warsztaty technologiczne",
    author: "Anna Kowalska",
    amount: 800,
    deadline: "2026-12-01",
    votesFor: [],
    votesAgainst: [],
    status: "aktywna",
  },
  {
    id: "p2",
    title: "Zakup sprzętu audio",
    author: "Piotr Nowak",
    amount: 1200,
    deadline: "2026-12-05",
    votesFor: [],
    votesAgainst: [],
    status: "aktywna",
  },
];
