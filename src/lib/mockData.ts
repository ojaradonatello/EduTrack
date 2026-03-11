export interface Transaction {
  id: string;
  hash: string;
  from: string;
  to: string;
  amount: number;
  currency: string;
  school: string;
  purpose: string;
  status: "confirmed" | "pending";
  blockNumber: number;
  timestamp: string;
}

export interface School {
  id: string;
  name: string;
  region: string;
  totalFunds: number;
  disbursed: number;
  balance: number;
  transactionCount: number;
}

export const mockTransactions: Transaction[] = [
  {
    id: "TXN-001",
    hash: "0x8a3f...c4e2",
    from: "0x1234...abcd",
    to: "0x5678...ef01",
    amount: 245000,
    currency: "UGX",
    school: "ATIAK Primary",
    purpose: "Textbook procurement",
    status: "confirmed",
    blockNumber: 18234521,
    timestamp: "2026-03-10T14:32:00Z",
  },
  {
    id: "TXN-002",
    hash: "0x7b2e...d1a9",
    from: "0x1234...abcd",
    to: "0x9abc...2345",
    amount: 180000,
    currency: "UGX",
    school: "GULU Secondary",
    purpose: "Laboratory equipment",
    status: "confirmed",
    blockNumber: 18234498,
    timestamp: "2026-03-10T11:15:00Z",
  },
  {
    id: "TXN-003",
    hash: "0x3c9d...f5b7",
    from: "0xdef0...6789",
    to: "0x5678...ef01",
    amount: 520000,
    currency: "UGX",
    school: "NEGRI Primary",
    purpose: "Infrastructure repair",
    status: "confirmed",
    blockNumber: 18234472,
    timestamp: "2026-03-09T16:45:00Z",
  },
  {
    id: "TXN-004",
    hash: "0x1f4a...e8c3",
    from: "0x1234...abcd",
    to: "0xbcde...7890",
    amount: 95000,
    currency: "UGX",
    school: "GULU Secondary Academy",
    purpose: "Staff training",
    status: "pending",
    blockNumber: 18234455,
    timestamp: "2026-03-09T09:20:00Z",
  },
  {
    id: "TXN-005",
    hash: "0x6e8b...a2d4",
    from: "0xdef0...6789",
    to: "0x9abc...2345",
    amount: 160530,
    currency: "UGX",
    school: "Secred Heart Secondary",
    purpose: "Meal programme",
    status: "confirmed",
    blockNumber: 18234430,
    timestamp: "2026-03-08T13:50:00Z",
  },
];

export const mockSchools: School[] = [
  {
    id: "SCH-001",
    name: "Opit Primary",
    region: "Northern Uganda",
    totalFunds: 1250000,
    disbursed: 765000,
    balance: 485000,
    transactionCount: 14,
  },
  {
    id: "SCH-002",
    name: "Graceland Secondary",
    region: "Northern Uganda",
    totalFunds: 980000,
    disbursed: 340530,
    balance: 639470,
    transactionCount: 8,
  },
  {
    id: "SCH-003",
    name: "Kitgum Primary",
    region: "Northern Uganda",
    totalFunds: 450000,
    disbursed: 95000,
    balance: 355000,
    transactionCount: 3,
  },
  {
    id: "SCH-004",
    name: "Seta Secondary",
    region: "Central Uganda",
    totalFunds: 720000,
    disbursed: 0,
    balance: 720000,
    transactionCount: 0,
  },
];
