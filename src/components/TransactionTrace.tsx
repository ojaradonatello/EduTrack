import { useState } from "react";
import { Transaction } from "@/lib/mockData";

interface TransactionTraceProps {
  transaction: Transaction;
  onClose: () => void;
}

const TransactionTrace = ({ transaction, onClose }: TransactionTraceProps) => {
  return (
    <div className="relative">
      {/* Dimmed overlay above */}
      <div
        className="fixed inset-0 z-40 bg-background/50 cursor-pointer"
        onClick={onClose}
      />
      {/* Cobalt divider line */}
      <div className="fixed left-sidebar right-0 top-1/2 z-50 h-px bg-primary" />
      {/* Trace panel below the line */}
      <div className="fixed left-sidebar right-0 top-1/2 bottom-0 z-50 overflow-auto bg-background">
        <div className="max-w-content mx-auto px-8 py-10">
          <p className="text-xs text-muted-foreground mb-6 font-body uppercase tracking-widest">
            Transaction Trace — {transaction.id}
          </p>
          <div className="space-y-4 font-mono-ledger text-sm">
            <Row label="Transaction Hash" value={transaction.hash} />
            <Row label="Block Number" value={String(transaction.blockNumber)} />
            <Row label="From" value={transaction.from} />
            <Row label="To" value={transaction.to} />
            <Row label="Amount" value={`UGX ${transaction.amount.toLocaleString()}`} />
            <Row label="Purpose" value={transaction.purpose} />
            <Row label="School" value={transaction.school} />
            <Row label="Status" value={transaction.status.toUpperCase()} />
            <Row label="Timestamp" value={new Date(transaction.timestamp).toUTCString()} />
          </div>
        </div>
      </div>
    </div>
  );
};

const Row = ({ label, value }: { label: string; value: string }) => (
  <div className="flex border-b border-rule pb-3">
    <span className="w-48 shrink-0 text-muted-foreground">{label}</span>
    <span className="text-foreground">{value}</span>
  </div>
);

export default TransactionTrace;
